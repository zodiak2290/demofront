# Chat IA — Cloudflare Worker proxy (spec 006)

Proxy entre el chat de `/home` y Gemini, alternativa sin plan Blaze a la
Cloud Function de `functions/`. La API key vive solo como secreto del
Worker; nunca en el cliente ni en este repo. Capa gratuita de Cloudflare,
sin tarjeta.

Contrato: `POST { pregunta: string, idioma: 'es' | 'en' }` →
`{ respuesta: string }`. Mismo contexto fijo del perfil, rechazo fuera de
tema y límites que `functions/`.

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

5. Desplegar:

   ```bash
   wrangler deploy
   ```

   Al final imprime la URL, algo como
   `https://chat-ia-alberto.<tu-subdominio>.workers.dev`.

6. Apuntar el cliente a esa URL: en `src/environments/environment.ts` y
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
