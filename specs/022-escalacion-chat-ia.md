# Spec 022 — Escalación del chat IA a Alberto por correo

## Objetivo

Que el chat IA de `/home` (specs 006 y 021) avise a Alberto por correo
**solo en casos muy específicos**, sin convertir cada pregunta sin
respuesta en un correo. Nada de spam.

## Colocación

- Superficie: el chat existente en `/home` y su Worker
  (`chat-ia-alberto`). No se crea ruta nueva ni se toca la landing.
- Reemplaza: nada. Al detectar un caso específico, el chat **ofrece**
  enviar el aviso con un formulario (nombre, número y correo del
  visitante) y solo manda el correo si el visitante confirma. Sin
  confirmación no se envía nada.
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
- El correo incluye motivo, pregunta, idioma y nombre, número y correo
  que el visitante confirmó en el formulario; nunca la IP. Texto
  plano, sin HTML.
- Solo se afirma «le avisé a Alberto» si el proveedor confirmó el
  envío. Si la escalación no está configurada, falla o se alcanzó el
  tope, el chat dirige a los canales públicos sin afirmar el aviso.

## Correo

- Proveedor: Resend (capa gratuita), API key solo como secreto del
  Worker: `wrangler secret put RESEND_API_KEY`. Nunca en el repo.
- Destino y remitente en `wrangler.toml` (`ESCALACION_DESTINO`,
  `ESCALACION_REMITENTE`); el remitente exige verificar el dominio
  `albertomartinez.dev` en Resend (registros DNS en Porkbun).
- El correo confirmado por el visitante va como `reply_to` para que
  Alberto responda directo; su número va en el cuerpo.

## Contrato

`POST { pregunta, idioma }` → `{ respuesta, fuentes, escalado,
ofertaEscalacion? }`. Detectar un caso solo agrega `ofertaEscalacion`;
no envía correo. La UI pide nombre, número y correo y, solo si el
visitante confirma, manda `POST { accion: 'escalar', confirmado: true,
pregunta, idioma, visitante: { nombre, telefono, correo } }`. El Worker
revalida el caso específico y los datos antes de enviar.
`escalado: true` solo cuando el correo se envió de verdad.

## Pasos manuales de Alberto

1. Crear cuenta gratuita en Resend y verificar el dominio
   `albertomartinez.dev` (DNS en Porkbun, sin tocar los registros de
   Firebase ni los del correo Zoho).
2. `cd worker && npx wrangler secret put RESEND_API_KEY` (el valor va
   solo en el prompt oculto, nunca en el chat ni en capturas).
3. Mergear el PR a develop y luego develop → master con merge commit.
4. `cd worker && npx wrangler deploy`.
5. Probar en `/home` con «Quiero agendar una entrevista con Alberto»:
   sin confirmar no llega nada; al completar nombre, número y correo y
   confirmar, llega el aviso con esos datos. Una pregunta normal no
   ofrece escalación.

## Criterios de aceptación

- Los tres disparadores ofrecen el aviso; el correo solo sale tras la
  confirmación del visitante con nombre, número y correo válidos, y
  los incluye. Preguntas normales, preguntas sin respuesta fuera de
  temas clave y «¿cómo lo contacto?» no ofrecen nada.
- Segunda escalación de la misma IP en 24 h no envía otro correo.
- Sin `RESEND_API_KEY` el chat sigue respondiendo igual que hoy y no
  afirma haber avisado.
- La UI solo muestra el aviso cuando `escalado` es true.
