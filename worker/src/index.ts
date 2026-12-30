import { EntornoWorker } from "./interfaces/chat.interface";
import { GeminiProveedor } from "./clases/gemini-proveedor";
import { LimitadorTasa } from "./clases/limitador-tasa";
import { ManejadorChat } from "./clases/manejador-chat";
import { BuscadorRag } from "./clases/buscador-rag";
import { EscaladorChat } from "./clases/escalador-chat";
import {
  MAX_PREGUNTAS_POR_DIA,
  MAX_PREGUNTAS_POR_MINUTO,
  MODELO_POR_DEFECTO,
  ORIGENES_PERMITIDOS,
} from "./constantes/chat.constantes";

// La API key vive solo como secreto del Worker:
//   wrangler secret put GEMINI_API_KEY
const limitador = new LimitadorTasa(
  MAX_PREGUNTAS_POR_MINUTO,
  MAX_PREGUNTAS_POR_DIA,
);
// Spec 022: un solo escalador por isolate para que los topes anti-spam
// (1 por IP/24 h, máximo diario) se compartan entre peticiones. La API
// key llega por env en cada petición; se guarda solo en esta instancia.
let escalador: EscaladorChat | null = null;

function cabecerasCors(origen: string | null): Record<string, string> {
  if (!origen || !ORIGENES_PERMITIDOS.includes(origen)) {
    return {};
  }
  return {
    "Access-Control-Allow-Origin": origen,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function responderJson(
  estado: number,
  cuerpo: unknown,
  origen: string | null,
): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: {
      "Content-Type": "application/json",
      ...cabecerasCors(origen),
    },
  });
}

/**
 * Proxy del chat IA con RAG (specs 006, 021 y 022), sin Blaze.
 * Contrato: POST { pregunta: string, idioma: 'es' | 'en' }
 *        -> { respuesta, fuentes, escalado, ofertaEscalacion? }
 * Confirmación del visitante: POST { accion: 'escalar', confirmado: true,
 *   pregunta, idioma, visitante: { nombre, telefono, correo } }
 */
export default {
  async fetch(request: Request, env: EntornoWorker): Promise<Response> {
    const origen = request.headers.get("Origin");
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: cabecerasCors(origen),
      });
    }
    if (request.method !== "POST") {
      return responderJson(405, { error: "metodo_no_permitido" }, origen);
    }
    let cuerpo: unknown;
    try {
      cuerpo = await request.json();
    } catch {
      return responderJson(400, { error: "pregunta_requerida" }, origen);
    }
    const proveedor = new GeminiProveedor(
      env.GEMINI_API_KEY,
      env.GEMINI_MODEL ?? MODELO_POR_DEFECTO,
    );
    escalador ??= new EscaladorChat(
      env.RESEND_API_KEY,
      env.ESCALACION_DESTINO,
      env.ESCALACION_REMITENTE,
    );
    const manejador = new ManejadorChat(
      proveedor,
      limitador,
      new BuscadorRag(env.AI, env.VECTORIZE),
      escalador,
    );
    const ip = request.headers.get("CF-Connecting-IP") ?? "desconocida";
    const resultado = await manejador.atender(ip, cuerpo);
    return responderJson(resultado.estado, resultado.cuerpo, origen);
  },
};
