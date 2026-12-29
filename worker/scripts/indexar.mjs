// Ingesta RAG (spec 021): parte worker/fuentes/*.md en fragmentos,
// genera embeddings con Workers AI (@cf/baai/bge-m3, 1024 dims) y los
// sube a Vectorize (índice perfil-alberto). IDs deterministas: reindexar
// es idempotente; los fragmentos que ya no existen se borran según el
// manifiesto local .indexados.json (no se versiona).
//
// Uso (en la máquina de Alberto, nunca en CI ni en el cliente):
//   cd worker
//   CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... node scripts/indexar.mjs
// El token necesita permisos Workers AI (Edit) y Vectorize (Edit).
// No pegar el token en el chat ni en el repo.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MODELO = "@cf/baai/bge-m3";
const INDICE = "perfil-alberto";
const MAX_FRAGMENTO = 600;
const SOLAPE = 80;
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const { CLOUDFLARE_ACCOUNT_ID: cuenta, CLOUDFLARE_API_TOKEN: token } =
  process.env;
if (!cuenta || !token) {
  console.error(
    "Faltan CLOUDFLARE_ACCOUNT_ID y/o CLOUDFLARE_API_TOKEN en el entorno.",
  );
  process.exit(1);
}
const api = `https://api.cloudflare.com/client/v4/accounts/${cuenta}`;
const cabeceras = { Authorization: `Bearer ${token}` };

function partir(texto) {
  const trozos = [];
  let resto = texto.trim();
  while (resto.length > MAX_FRAGMENTO) {
    let corte = resto.lastIndexOf(". ", MAX_FRAGMENTO);
    if (corte < MAX_FRAGMENTO / 2) corte = MAX_FRAGMENTO;
    trozos.push(resto.slice(0, corte + 1).trim());
    resto = resto.slice(Math.max(0, corte + 1 - SOLAPE)).trim();
  }
  if (resto) trozos.push(resto);
  return trozos;
}

async function fragmentos() {
  const salida = [];
  const archivos = (await readdir(join(raiz, "fuentes")))
    .filter((a) => a.endsWith(".md"))
    .sort();
  for (const archivo of archivos) {
    const contenido = await readFile(join(raiz, "fuentes", archivo), "utf8");
    const documento = contenido.match(/^# (.+)$/m)?.[1] ?? archivo;
    const idioma = archivo.includes("-en") ? "en" : "es";
    for (const bloque of contenido.split(/^## /m).slice(1)) {
      const [seccion, ...lineas] = bloque.split("\n");
      for (const texto of partir(lineas.join("\n"))) {
        const id = createHash("sha256")
          .update(`${documento}|${seccion.trim()}|${texto}`)
          .digest("hex")
          .slice(0, 48);
        salida.push({
          id,
          texto,
          metadata: {
            documento,
            seccion: seccion.trim(),
            idioma,
            texto,
          },
        });
      }
    }
  }
  return salida;
}

async function embeddings(textos) {
  const respuesta = await fetch(`${api}/ai/run/${MODELO}`, {
    method: "POST",
    headers: { ...cabeceras, "Content-Type": "application/json" },
    body: JSON.stringify({ text: textos }),
  });
  if (!respuesta.ok) {
    throw new Error(`Workers AI respondió ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  return datos.result.data;
}

async function subir(vectores) {
  const ndjson = vectores.map((v) => JSON.stringify(v)).join("\n");
  const formulario = new FormData();
  formulario.append(
    "vectors",
    new Blob([ndjson], { type: "application/x-ndjson" }),
    "vectores.ndjson",
  );
  const respuesta = await fetch(
    `${api}/vectorize/v2/indexes/${INDICE}/upsert`,
    { method: "POST", headers: cabeceras, body: formulario },
  );
  if (!respuesta.ok) {
    throw new Error(`Vectorize upsert respondió ${respuesta.status}`);
  }
}

async function borrar(ids) {
  if (!ids.length) return;
  const respuesta = await fetch(
    `${api}/vectorize/v2/indexes/${INDICE}/delete_by_ids`,
    {
      method: "POST",
      headers: { ...cabeceras, "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    },
  );
  if (!respuesta.ok) {
    throw new Error(`Vectorize delete respondió ${respuesta.status}`);
  }
}

const lista = await fragmentos();
const vectores = [];
for (let i = 0; i < lista.length; i += 50) {
  const lote = lista.slice(i, i + 50);
  const valores = await embeddings(lote.map((f) => f.texto));
  lote.forEach((f, j) =>
    vectores.push({ id: f.id, values: valores[j], metadata: f.metadata }),
  );
}
await subir(vectores);

const manifiesto = join(raiz, "scripts", ".indexados.json");
let anteriores = [];
try {
  anteriores = JSON.parse(await readFile(manifiesto, "utf8"));
} catch {
  anteriores = [];
}
const actuales = new Set(lista.map((f) => f.id));
await borrar(anteriores.filter((id) => !actuales.has(id)));
await writeFile(manifiesto, JSON.stringify([...actuales], null, 2));
console.log(
  `Indexados ${lista.length} fragmentos en ${INDICE} con ${MODELO}.`,
);
