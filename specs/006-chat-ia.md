# Spec 006: Chat con IA sobre la experiencia de Alberto

## Objetivo
Chat con IA en /home que responde preguntas sobre la experiencia profesional de Alberto usando su CV/perfil como contexto, para que un reclutador pregunte en lenguaje natural («¿tiene experiencia en banca?») y reciba respuestas basadas solo en datos reales de su perfil.

## Contexto
Sección nueva dentro de /home (no en la landing). Enfoque RAG simple con contexto fijo: el perfil completo de Alberto va en el prompt del sistema, sin base vectorial ni embeddings. La API key vive solo en el servidor, nunca en el cliente Angular. Estilo visual acorde a las demos existentes (Decorator, Strategy) y a la landing. Construir con componentes Angular reutilizables lo más que se pueda. Estructura por carpetas: interfaces/, clases/ y constantes/, una clase por archivo.

## Arquitectura
1. Cliente: componente Angular de chat en /home que envía la pregunta por HTTPS al proxy y muestra la respuesta en streaming o completa. Sin ninguna API key ni secreto en el bundle.
2. Proxy (opción principal): Cloud Function de Firebase (proyecto angulardemo-68c02) que recibe la pregunta, aplica los límites anti-abuso, arma el prompt con el contexto fijo del perfil y llama al modelo Gemini. La API key se guarda como secreto de la función (Secret Manager / variables de entorno), nunca en el repo. Requiere plan Blaze (pago por uso); con tráfico de portafolio el costo esperado es de centavos, con alerta de presupuesto configurada.
3. Alternativa documentada: si no se quiere Blaze, el mismo proxy como Worker de Cloudflare (capa gratuita), con la API key como secreto del Worker. El cliente solo cambia la URL del endpoint; el contrato de la API es el mismo.
4. Contrato: POST { pregunta: string, idioma: 'es' | 'en' } → { respuesta: string }. Errores con código y mensaje genérico, sin filtrar detalles internos ni la key.

## Contexto del perfil (fuente de verdad)
El prompt del sistema incluye únicamente datos reales y verificados de Alberto:
- Fullstack Developer, 10+ años. Angular/TypeScript 10 años (versión 15 la más reciente en producción; 18 solo práctica/académica), Java 9 años, Spring Boot 7 años, REST APIs 10 años, AWS 1 año. .NET y Python intermedios.
- Experiencia en banca/fintech (Santander vía NEORIS desde abril 2025), industria (CEMEX vía NEORIS, ene 2023–feb 2025) y sector público.
- Inglés intermedio (B1), en práctica activa. Nunca afirmar fluidez ni nivel avanzado.
- Base en Oaxaca de Juárez, México. Trabajo 100% remoto; no se reubica.
- Contacto: LinkedIn y correo públicos del portafolio.
Reglas del prompt: responder solo con base en ese contexto; si algo no está en el perfil, decir que no tiene ese dato y sugerir contactar a Alberto; nunca inventar experiencia, años, empresas, certificaciones ni salarios.

## Requisitos
1. Chat visible en /home con historial de la conversación, campo de texto, botón enviar y estado de carga mientras responde. Responsive en móvil sin desbordamiento, controles accesibles.
2. Preguntas sugeridas como botones al abrir (p. ej. «¿Tiene experiencia en banca?», «¿Qué stack domina?», «¿Trabaja remoto desde dónde?», «¿Cuál es su nivel de inglés?»), en ES/EN según el idioma activo del sitio.
3. Idioma: responde en el idioma de la pregunta (ES/EN), coherente con el selector de idioma existente.
4. Solo temas de su perfil: preguntas fuera de tema (tareas, código ajeno, temas generales) se rechazan amablemente redirigiendo a su experiencia.
5. Límites anti-abuso en el servidor: longitud máxima de mensaje (500 caracteres), rate limit por IP (p. ej. 10 preguntas por minuto y tope diario por IP), máximo de tokens de salida acotado, timeout de la llamada al modelo.
6. Sin persistencia de conversaciones: ni Firestore ni logs con el contenido de las preguntas más allá de lo mínimo operativo. No tocar colecciones ni reglas de Firestore.
7. Manejo de errores en el cliente: si el proxy falla o se alcanza el límite, mensaje claro en ES/EN sin romper la página.
8. Aviso breve visible: respuestas generadas por IA a partir de su CV; para datos formales, contactar a Alberto.
9. jscpd en 0 clones: reutilizar estilos/componentes compartidos de las demos en vez de copiar bloques.

## Fuera de alcance
- Base vectorial, embeddings o RAG con documentos dinámicos.
- Autenticación de visitantes, guardar conversaciones, analítica de preguntas.
- Generar cartas de presentación o análisis CV vs vacante (posibles specs futuras).
- Cambiar el modelo a otro proveedor en esta spec (Gemini principal; el proxy deja el proveedor encapsulado en una clase).

## Criterios de aceptación
- [ ] Chat en /home responde preguntas sobre la experiencia de Alberto usando solo el contexto fijo de su perfil.
- [ ] La API key no aparece en el cliente ni en el repo; solo en el secreto del servidor (Cloud Function o Worker).
- [ ] Pregunta fuera de tema se rechaza amablemente; dato no presente en el perfil no se inventa.
- [ ] Inglés declarado como intermedio (B1); remoto desde Oaxaca; stack y años exactos según el contexto.
- [ ] Preguntas sugeridas ES/EN funcionales; responde en el idioma de la pregunta.
- [ ] Rate limit y longitud máxima aplicados en el servidor; al excederlos, mensaje claro en el cliente.
- [ ] Móvil sin desbordamiento; estado de carga y errores visibles sin romper /home.
- [ ] Sin persistencia de conversaciones ni cambios en Firestore; jscpd 0 clones.
- [ ] Alternativa Cloudflare Worker documentada en el PR si no se activa Blaze; PR enumera cada criterio.
