# Chat IA — Cloud Function proxy (spec 006)

Proxy entre el chat de `/home` y Gemini. La API key vive solo como
secreto de Firebase; nunca en el cliente ni en este repo.

Contrato: `POST { pregunta: string, idioma: 'es' | 'en' }` →
`{ respuesta: string }`. Hosting lo expone en `/api/chat-ia` con el
rewrite de `firebase.json`.

## Despliegue (lo hace Alberto; requiere plan Blaze)

1. Activar el plan Blaze en el proyecto `angulardemo-68c02` y crear una
   alerta de presupuesto (p. ej. USD 5) en Google Cloud Billing.
2. Obtener una API key de Gemini en Google AI Studio.
3. Cargarla como secreto (pide el valor por terminal, no queda en el repo):

   ```bash
   firebase functions:secrets:set GEMINI_API_KEY --project angulardemo-68c02
   ```

4. Instalar dependencias y desplegar solo esta función:

   ```bash
   cd functions && npm install && cd ..
   firebase deploy --only functions:chatIa --project angulardemo-68c02
   ```

5. Desplegar Hosting (merge a master o `firebase deploy --only hosting`)
   para que el rewrite `/api/chat-ia` apunte a la función.

Opcional: cambiar el modelo con la variable `GEMINI_MODEL`
(por defecto `gemini-2.5-flash`).

## Límites anti-abuso

- Pregunta máxima de 500 caracteres (cliente y servidor).
- Rate limit por IP en memoria: 10 preguntas/minuto y 100/día
  (por instancia; `maxInstances` está acotado a 3).
- Salida acotada a 400 tokens y timeout de 20 s al modelo.
- Sin persistencia de conversaciones ni logs con el contenido.

## Alternativa sin Blaze: Cloudflare Worker

El mismo proxy puede vivir como Worker de Cloudflare (capa gratuita):
un `fetch` handler que valide longitud y rate limit, arme el mismo
prompt con el perfil y llame a Gemini con la key como secreto del
Worker (`wrangler secret put GEMINI_API_KEY`). El cliente solo cambia
`chatIaUrl` en `src/environments/` por la URL del Worker; el contrato
de la API es el mismo.
