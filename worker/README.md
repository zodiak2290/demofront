# Chat IA — Cloudflare Worker proxy con RAG (specs 006, 021 y 022)

Proxy entre el chat de `/home` y Gemini, alternativa sin plan Blaze a la
Cloud Function de `functions/`. La API key vive solo como secreto del
Worker; nunca en el cliente ni en este repo. Capa gratuita de Cloudflare,
sin tarjeta.

Contrato: `POST { pregunta: string, idioma: 'es' | 'en' }` →
`{ respuesta, fuentes, escalado, ofertaEscalacion? }`.

RAG (spec 021): los documentos de `worker/fuentes/` (perfil, CV ES/EN,
proyectos; sin datos privados) se parten en fragmentos, se vectorizan con
Workers AI (`@cf/baai/bge-m3`, 1024 dimensiones, coseno) y se guardan en
Vectorize (índice `perfil-alberto`). Al preguntar, el Worker busca los
fragmentos más similares y Gemini responde solo con ellos, citando
fuentes. Sin fragmentos relevantes responde que no tiene el dato, sin
inventar. Fecha de primer indexado: pendiente de ejecutar la ingesta.

## Despliegue (lo hace Alberto)

1. Crear cuenta gratuita en https://dash.cloudflare.com/sign-up
   (solo correo y contraseña; no pide tarjeta para Workers gratis).
2. Obtener una API key de Gemini en Google AI Studio
   (https://aistudio.google.com/apikey). No pegarla en el chat ni en el repo.
3. Instalar Wrangler y entrar con la cuenta de Cloudflare:

   ```bash
   npm install -g wrangler
   wrangler login
   ```

4. Cargar la key como secreto (la pide por terminal, no queda en el repo):

   ```bash
   cd worker
   wrangler secret put GEMINI_API_KEY
   ```

5. Crear el índice Vectorize e indexar las fuentes (spec 021):

   ```bash
   cd worker
   npx wrangler vectorize create perfil-alberto --dimensions=1024 --metric=cosine
   ```

   Crear un API token en Cloudflare (My Profile → API Tokens) con permisos
   Workers AI Edit y Vectorize Edit, y correr la ingesta con el token solo
   en variables de entorno de tu terminal (nunca en el repo ni en el chat):

   ```bash
   CLOUDFLARE_ACCOUNT_ID=<tu-account-id> CLOUDFLARE_API_TOKEN=<tu-token> node scripts/indexar.mjs
   ```

   Reindexar tras cada cambio en `worker/fuentes/` con el mismo comando;
   es idempotente (IDs deterministas, borra fragmentos obsoletos).

6. Desplegar:

   ```bash
   wrangler deploy
   ```

   Al final imprime la URL, algo como
   `https://chat-ia-alberto.<tu-subdominio>.workers.dev`.

7. Apuntar el cliente a esa URL: en `src/environments/environment.ts` y
   `src/environments/environment.prod.ts` cambiar

   ```ts
   chatIaUrl: '/api/chat-ia',
   ```

   por la URL absoluta del Worker:

   ```ts
   chatIaUrl: 'https://chat-ia-alberto.<tu-subdominio>.workers.dev',
   ```

   El cliente ya acepta URL absoluta; no hay que tocar más código.
   Después merge a develop → master para que Hosting publique el cambio.

Opcional: cambiar el modelo editando `GEMINI_MODEL` en `wrangler.toml`
(por defecto `gemini-2.5-flash`) y volver a correr `wrangler deploy`.

## Límites anti-abuso

- Pregunta máxima de 500 caracteres (cliente y servidor).
- Rate limit por IP en memoria: 10 preguntas/minuto y 100/día. En
  Cloudflare el conteo es por isolate y aproximado (puede haber varios
  isolates y se reciclan); es una primera barrera, no un límite global
  estricto. Para eso haría falta KV o Durable Objects.
- CORS solo para `https://albertomartinez.dev`,
  `https://angulardemo-68c02.web.app` y
  `https://angulardemo-68c02.firebaseapp.com`.
- Salida acotada a 400 tokens y timeout de 20 s al modelo.
- Sin persistencia de conversaciones ni logs con el contenido.

## Nota

Si algún día se activa Blaze, la Cloud Function de `functions/` sigue
disponible: basta volver `chatIaUrl` a `/api/chat-ia`. No usar ambos
proxies a la vez.


## Escalación a Alberto (spec 022)

Solo tres casos ofrecen avisar a Alberto: intención explícita de
contratar/entrevistar/agendar, datos de contacto dejados a propósito
por el visitante, o tema clave (disponibilidad, salario, contrato,
visa, reubicación, horario, proceso de entrevista) sin respuesta en
las fuentes. Detectar el caso no envía nada: la UI pide nombre, número
y correo, y el correo solo sale si el visitante confirma (el Worker
revalida el caso y los datos; el aviso incluye nombre, número y
correo, con `reply_to` al visitante). Todo lo demás no escala. Topes:
1 por IP cada 24 h y 5 al día. Sin configurar, el chat responde igual
y no afirma haber avisado.

Para activarla: cuenta gratuita en Resend, verificar el dominio
`albertomartinez.dev` (registros DNS en Porkbun, sin tocar Firebase
ni Zoho) y cargar la key como secreto:

```bash
cd worker
npx wrangler secret put RESEND_API_KEY
npx wrangler deploy
```
