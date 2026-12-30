# Spec 022 — Escalación del chat IA a Alberto por correo

## Objetivo

Que el chat IA de `/home` (specs 006 y 021) avise a Alberto por correo
**solo en casos muy específicos**, sin convertir cada pregunta sin
respuesta en un correo. Nada de spam.

## Colocación

- Superficie: el chat existente en `/home` y su Worker
  (`chat-ia-alberto`). No se crea ruta nueva ni se toca la landing.
- Reemplaza: nada. Agrega un aviso visual en la burbuja del asistente
  cuando la escalación sí se envió.
- Queda intacto: RAG, fuentes citadas, rate limit, grounding.

## Disparadores exactos (los únicos tres)

Detección determinista por patrones ES/EN en el Worker, sin pedirle al
modelo que clasifique (evita falsos positivos del LLM):

1. **Intención explícita de contacto laboral**: el visitante dice que
   quiere contratar, entrevistar, agendar entrevista/llamada o hablar
   con Alberto, o que tiene una vacante/oferta/proyecto para él.
   Ej.: «quiero contratarlo», «agendar una entrevista», «tenemos una
   vacante para Alberto», "we want to hire him", "schedule an
   interview". Preguntar «¿cómo lo contacto?» NO escala: eso se
   responde con los canales públicos.
2. **Datos de contacto dejados a propósito**: el mensaje trae un correo
   o teléfono del visitante junto a una frase de contacto («mi correo
   es…», «escríbeme a…», "my email is…", "reach me at…"). Un correo
   suelto sin contexto no escala. El correo público de Alberto
   mencionado en la pregunta no cuenta como dato del visitante.
3. **Tema clave sin respuesta en fuentes**: la búsqueda RAG no encontró
   fragmentos relevantes **y** la pregunta es sobre disponibilidad o
   fecha de inicio, salario/tarifa, tipo de contrato o facturación,
   visa/permiso de trabajo, reubicación, zona horaria u horario, o
   proceso de entrevista. Cualquier otra pregunta sin respuesta NO
   escala; se responde el fallback honesto de la spec 021.

## Anti-spam

- Máximo 1 escalación por IP cada 24 horas y 5 al día en total
  (conteo en memoria del isolate, aproximado como el rate limit).
- El correo incluye motivo, pregunta, idioma y dato de contacto si lo
  dejó; nunca la IP. Texto plano, sin HTML.
- Solo se afirma «le avisé a Alberto» si el proveedor confirmó el
  envío. Si la escalación no está configurada, falla o se alcanzó el
  tope, el chat dirige a los canales públicos sin afirmar el aviso.

## Correo

- Proveedor: Resend (capa gratuita), API key solo como secreto del
  Worker: `wrangler secret put RESEND_API_KEY`. Nunca en el repo.
- Destino y remitente en `wrangler.toml` (`ESCALACION_DESTINO`,
  `ESCALACION_REMITENTE`); el remitente exige verificar el dominio
  `albertomartinez.dev` en Resend (registros DNS en Porkbun).
- Si el visitante dejó su correo, va como `reply_to` para que Alberto
  responda directo.

## Contrato

`POST { pregunta, idioma }` → `{ respuesta, fuentes, escalado }`.
`escalado: true` solo cuando el correo se envió de verdad. La UI
muestra «Aviso enviado a Alberto» / "Notice sent to Alberto" en la
burbuja.

## Pasos manuales de Alberto

1. Crear cuenta gratuita en Resend y verificar el dominio
   `albertomartinez.dev` (DNS en Porkbun, sin tocar los registros de
   Firebase ni los del correo Zoho).
2. `cd worker && npx wrangler secret put RESEND_API_KEY` (el valor va
   solo en el prompt oculto, nunca en el chat ni en capturas).
3. Mergear el PR a develop y luego develop → master con merge commit.
4. `cd worker && npx wrangler deploy`.
5. Probar en `/home` con «Quiero agendar una entrevista con Alberto»
   y confirmar que llega el correo; probar una pregunta normal y
   confirmar que NO llega nada.

## Criterios de aceptación

- Los tres disparadores envían correo; preguntas normales, preguntas
  sin respuesta fuera de temas clave y «¿cómo lo contacto?» no.
- Segunda escalación de la misma IP en 24 h no envía otro correo.
- Sin `RESEND_API_KEY` el chat sigue respondiendo igual que hoy y no
  afirma haber avisado.
- La UI solo muestra el aviso cuando `escalado` es true.
