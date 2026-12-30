# Spec 021: RAG en el chat IA — respuestas con fuentes desde CV y proyectos

## Objetivo
Mejorar el chat IA existente (spec 006, en `/home`, con botón flotante en la landing) para que responda con **RAG real** (*Retrieval-Augmented Generation*): en vez de meter todo el perfil como contexto fijo en el prompt, los documentos de Alberto (CV, proyectos, experiencia) se parten en fragmentos, se convierten en vectores (*embeddings*) y se guardan en una base vectorial. Al preguntar, el servidor busca los fragmentos más parecidos a la pregunta y solo esos se le pasan al modelo, que responde **citando la fuente** de cada dato.

El objetivo es doble: respuestas más precisas y verificables para un reclutador, y demostrar arquitectura de IA aplicada real (embeddings, búsqueda semántica, *grounding* con fuentes) funcionando en producción sin costo.

## Contexto y estado actual
- El chat ya vive en producción: cliente Angular en `/home`, proxy en Cloudflare Worker (`worker/` en este repo, desplegado como `chat-ia-alberto`), modelo Gemini (`gemini-3.5-flash-lite`), API key como secreto del Worker, nunca en el cliente.
- Hoy el contexto es fijo: el perfil completo va en el prompt del sistema (spec 006). Funciona, pero no escala a documentos largos ni cita fuentes.
- Esta spec **reemplaza el contexto fijo por recuperación semántica**; no cambia la ruta, ni el diseño general del chat, ni el proveedor del modelo.
- Todo corre en el ecosistema Cloudflare ya en uso, en tiers gratuitos: Workers AI para embeddings, Vectorize como base vectorial, el Worker existente como orquestador. Sin cuentas nuevas, sin tarjeta, sin servidor que mantener.
- Kafka queda fuera: no hay broker serverless gratuito viable para esta web y no se simula una demo falsa. Si algún día se muestra Kafka, será en otro contexto (video/artículo con Docker local), no en esta spec.

## Colocación exacta
- **Ruta:** la misma de la spec 006, `/home`, con el botón flotante «Pregúntale a mi IA» en la landing (`/`). No se crea ruta nueva.
- **Qué reemplaza:** la fuente de contexto del Worker (prompt fijo → fragmentos recuperados de Vectorize) y el contrato de respuesta (se agregan fuentes).
- **Qué se agrega en UI:** bajo cada respuesta del asistente, las fuentes usadas (chips o lista breve: documento + sección, p. ej. «CV — Experiencia en Santander»). Nada más cambia visualmente salvo ese bloque.
- **Qué no se toca:** landing (salvo que el botón ya enlaza al chat), demos de patrones, landings de clientes, Firestore, analítica, rutas existentes.
- **Navegación:** igual que hoy; el visitante entra por el botón de la landing o por el sidebar a `/home`, pregunta, y ve respuesta + fuentes sin salir de la página.

## Arquitectura
1. **Ingesta (offline, manual):** un script en `worker/` (p. ej. `worker/scripts/indexar.ts` o `.mjs`) que:
   - Lee los documentos fuente versionados en el repo (ver «Documentos a indexar»).
   - Los parte en fragmentos (*chunks*) de ~300–600 caracteres con solape pequeño, respetando encabezados/secciones; cada fragmento conserva metadatos: `fuente` (documento), `seccion`, `idioma`, `url` pública si aplica.
   - Genera el embedding de cada fragmento con Workers AI.
   - Sube vectores + metadatos al índice de Vectorize, con IDs deterministas (hash de fuente+sección+texto) para que reindexar sea idempotente: lo que no cambió no se duplica, lo que cambió se reemplaza, lo que ya no existe se borra.
   - Se ejecuta a mano por Alberto cuando actualiza su CV/proyectos; no hay ingesta automática ni endpoint público de escritura.
2. **Índice Vectorize:** un índice (p. ej. `perfil-alberto`) con la dimensión y métrica (coseno) que exija el modelo de embeddings elegido. El modelo concreto de Workers AI (p. ej. familia BGE multilingüe) se confirma al implementar según disponibilidad y tier gratuito vigente; queda registrado en el README del Worker junto con dimensión y fecha de indexado.
3. **Consulta (en el Worker existente):** al recibir `{ pregunta, idioma }`:
   - Aplica los límites anti-abuso actuales (longitud máxima, rate limit) antes de gastar cómputo.
   - Genera el embedding de la pregunta con el mismo modelo de la ingesta.
   - Busca en Vectorize los `topK` fragmentos más similares (p. ej. 5) y descarta los que queden bajo un umbral de similitud definido en constantes.
   - Arma el prompt: instrucciones de grounding + fragmentos recuperados numerados + pregunta. Llama a Gemini como hoy.
   - Responde `{ respuesta, fuentes: [{ documento, seccion, url? }] }`, deduplicando fuentes.
4. **Fallback honesto:** si ningún fragmento supera el umbral, el chat no inventa: responde que no tiene ese dato en su perfil y sugiere contactar a Alberto (mismo comportamiento que la spec 006 ante datos ausentes). Si Vectorize o Workers AI fallan, error genérico claro en ES/EN sin romper `/home`; nunca se filtra detalle interno ni secretos.
5. **Cliente Angular:** consume el nuevo contrato, muestra las fuentes bajo la respuesta con componentes reutilizables (regla del repo: componentes pequeños, `interfaces/`, `clases/`, `constantes/`, una clase por archivo). Sin API keys ni secretos en el bundle, como hoy.

## Documentos a indexar (fuente de verdad)
Solo datos reales y verificados de Alberto, versionados en el repo para que el índice sea reproducible:
- CV en español y en inglés (texto extraído a Markdown en `worker/fuentes/` o carpeta equivalente; el PDF no se indexa directo).
- Descripción de proyectos destacados del portafolio (los mismos que muestra la landing).
- Perfil/resumen profesional y stack con años exactos.
Reglas de contenido, heredadas de la spec 006 y no negociables:
- Años exactos: Angular/TypeScript 10 (v15 la más reciente en producción; 18 solo práctica/académica), Java 9, Spring Boot 7, REST APIs 10, AWS 1; .NET y Python intermedios.
- Inglés intermedio (B1), nunca fluidez ni nivel avanzado.
- Base en Oaxaca de Juárez, México; trabajo 100% remoto, sin reubicación.
- Sin teléfono ni datos privados en los documentos indexados; contacto solo por los canales públicos del portafolio (correo público y LinkedIn).
- Nada de experiencia, empresas, certificaciones ni salarios que no estén en las fuentes. Si una fuente y el prompt discrepan, manda la fuente indexada; el prompt solo pone reglas de comportamiento.

## Requisitos
1. Chat en `/home` responde usando fragmentos recuperados de Vectorize, no el perfil completo en el prompt.
2. Cada respuesta con datos del perfil muestra sus fuentes (documento + sección) en la UI, en ES/EN según el idioma activo.
3. Grounding estricto: el modelo solo afirma datos presentes en los fragmentos recuperados; sin fragmentos relevantes, dice que no tiene el dato y sugiere contactar a Alberto.
4. Preguntas fuera de tema (tareas, código ajeno, temas generales) se rechazan amablemente, como en la spec 006.
5. Responde en el idioma de la pregunta (ES/EN); las fuentes pueden venir del documento en cualquiera de los dos idiomas sin traducir el nombre del documento.
6. Límites anti-abuso en el servidor antes de embeddings/búsqueda/modelo: longitud máxima, rate limit por IP, tope de tokens de salida, timeout. Sin persistencia de conversaciones ni logs con el contenido de las preguntas más allá de lo mínimo operativo (conteos en métricas de Cloudflare, como hoy).
7. Reindexado idempotente y documentado: un solo comando, IDs deterministas, borrado de fragmentos obsoletos, y registro de modelo/dimensión/fecha en el README del Worker.
8. Costo $0 en tiers gratuitos de Cloudflare para el volumen del portafolio; si un límite gratuito se acerca, el chat degrada con mensaje claro, nunca con cobro sorpresa ni tarjeta.
9. Secretos solo en el Worker (Gemini) y credenciales de ingesta solo en la máquina de Alberto; nada de claves en el repo ni en el cliente.
10. jscpd en 0 clones; reutilizar componentes/estilos del chat existente en vez de copiar bloques.
11. Página o sección breve «Cómo funciona» (en `/home` o enlazada desde el chat) con el diagrama documento → fragmentos → embeddings → Vectorize → búsqueda → Gemini, para que el reclutador entienda la arquitectura sin leer código. Texto en ES/EN.

## Fuera de alcance
- Kafka o cualquier streaming de eventos en la web.
- Ingesta automática, subida de documentos por visitantes, o indexar contenido de terceros.
- Autenticación de visitantes, guardar conversaciones, analítica de preguntas.
- Cambiar el modelo de generación (sigue Gemini) o el proveedor del proxy (sigue Cloudflare Worker).
- Generar cartas de presentación o análisis CV vs vacante (posibles specs futuras sobre esta misma base RAG).
- Streaming token a token de la respuesta (posible mejora posterior; no bloquea esta spec).

## Pasos manuales de Alberto (al implementar)
1. Crear el índice Vectorize y confirmar bindings en `wrangler.toml` (guía paso a paso, un comando a la vez).
2. Ejecutar el script de indexado la primera vez y tras cada cambio de CV/proyectos.
3. Desplegar el Worker actualizado con `npx wrangler deploy` tras el merge a develop → master.
Ningún paso requiere tarjeta ni plan de pago; si Cloudflare pidiera algo así, se detiene y se reevalúa antes de seguir.

## Criterios de aceptación
- [ ] El chat en `/home` responde preguntas del perfil recuperando fragmentos de Vectorize; el perfil completo ya no va en el prompt.
- [ ] Cada respuesta con datos muestra sus fuentes (documento + sección) en la UI, ES/EN.
- [ ] Pregunta sin fragmentos relevantes: no inventa, dice que no tiene el dato y sugiere contactar a Alberto.
- [ ] Pregunta fuera de tema rechazada amablemente; inglés declarado B1; remoto desde Oaxaca; años y stack exactos según las fuentes.
- [ ] Documentos fuente versionados en el repo, sin teléfono ni datos privados; reindexado idempotente con un comando documentado.
- [ ] Modelo de embeddings, dimensión e índice registrados en el README del Worker; secretos fuera del repo y del cliente.
- [ ] Rate limit y longitud máxima aplicados antes de gastar cómputo; errores claros en ES/EN sin romper `/home`.
- [ ] Sin persistencia de conversaciones ni cambios en Firestore; jscpd 0 clones; móvil sin desbordamiento.
- [ ] Sección «Cómo funciona» visible con el diagrama de la arquitectura RAG.
- [ ] Costo $0 verificado en el panel de Cloudflare tras el despliegue; PR de implementación enumera cada criterio.
