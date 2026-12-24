# Spec 002: Proyectos destacados sin secciones de skills

## Objetivo

Sustituir en la landing las secciones de habilidades con porcentajes e idiomas con barras por proyectos destacados basados en Firestore, manteniendo las habilidades relevantes como chips contextuales y presentando el idioma en una línea.

## Contexto

El portafolio Angular se publica en Firebase Hosting y sus datos se obtienen de Firestore. La landing es la referencia visual; no se debe copiar el estilo del panel admin legado. Esta spec se implementa en una rama y PR separados, únicamente después de que Spec 001 se haya mergeado, porque ambas modifican el menú principal de la landing.

Los proyectos se leen de la colección `projects`. Si la colección no existe, se creará con documentos cuya forma sea: `title`, `tagline` (una línea), `problem`, `solution`, `role`, `stack` (arreglo de strings), `demoUrl`, `repoUrl`, `imageUrl` y `order`. La siembra debe limitarse a los cuatro proyectos indicados en esta spec. Las reglas de Firestore no se modifican. Los datos que ya existan en Firestore, incluyendo skills, no se duplican en el código.

## Requisitos

1. Quitar de la landing la sección de skills con porcentajes y la sección de idiomas con barras. No borrar ni modificar los datos existentes en Firestore; dejar de presentar las skills como sección/barras.
2. Agregar una sección «Proyectos destacados» con tres o cuatro tarjetas alimentadas desde la colección `projects` en Firestore. Si la colección no existe, crearla y sembrar los cuatro documentos solicitados: «Constructor de formularios dinámicos», «RACC» (registro de clasificación de cartas; demo `https://racc-cartas.web.app`), la guía «50 Things You Must Do in Oaxaca» (Kindle) y una serie de videos de patrones de diseño en Python (YouTube). Respetar exactamente los campos definidos en el contexto. No inventar URLs, capturas, stacks o afirmaciones biográficas; usar valores verificables y dejar vacíos/omitir enlaces no disponibles cuando corresponda. No modificar reglas de seguridad.
3. Cada tarjeta debe mostrar imagen/captura arriba si tiene `imageUrl`; si no, usar un degradado con el título. Debajo mostrar título, tagline, problema y solución (cada uno en una o dos líneas), rol, stack como chips pequeños y los botones «Ver demo» y «Ver código» solo si sus URL correspondientes existen.
4. Las skills se muestran únicamente como chips dentro de los proyectos y de cada empleo de la sección de experiencia introducida por Spec 001. No mostrar porcentajes de skill en ninguna parte del sitio. No borrar los datos de skills de Firestore.
5. Mostrar el idioma en una sola línea en la sección de perfil/sobre mí y en el pie de página con el texto exacto: «Español nativo · Inglés intermedio (B1)».
6. Actualizar el menú principal de la landing a exactamente «Inicio», «Experiencia», «Proyectos», «Contacto»; quitar el enlace «Habilidades». «Experiencia» debe enlazar a su sección, «Proyectos» a la nueva sección y «Contacto» a la sección de contacto existente en el landing.
7. Mantener el estilo visual de la landing, con diseño responsive en móvil. Mostrar un estado de carga breve mientras llega Firestore y manejar una colección vacía o errores de lectura sin romper la landing.
8. No cambiar las reglas de seguridad de Firestore. No borrar documentos ni datos existentes de skills. Limitar los cambios de datos a la colección `projects` y documentos especificados en el requisito 2.

## Fuera de alcance

- Implementar esta spec antes de que Spec 001 esté mergeada.
- Cambiar la sección de contacto o el flujo del formulario.
- Borrar o migrar documentos de skills/idiomas existentes en Firestore.
- Cambiar reglas de seguridad de Firestore, modificar otras colecciones o crear campos adicionales a los definidos para `projects`.
- Mostrar barras o porcentajes de habilidades/idiomas en otra vista o componente del sitio.
- Sembrar proyectos distintos de los cuatro nombrados aquí.

## Criterios de aceptación

- [ ] La sección de habilidades porcentuales y la sección de idiomas con barras ya no aparecen en la landing; los documentos de skills en Firestore permanecen intactos.
- [ ] La landing muestra de tres a cuatro proyectos leídos de `projects`, con carga y estado vacío/error seguros. Si la colección no existía, se creó con exactamente los campos definidos y los cuatro proyectos especificados, sin contenido no verificado.
- [ ] Cada tarjeta muestra imagen si existe o degradado con título si no; además presenta título, tagline, problema, solución, rol y chips de stack. Problema y solución ocupan una o dos líneas cada uno.
- [ ] «Ver demo» y «Ver código» aparecen únicamente cuando existe la URL respectiva; el demo de RACC apunta a `https://racc-cartas.web.app`.
- [ ] Las skills solo aparecen como chips dentro de cada proyecto y de cada empleo de experiencia de Spec 001; ninguna skill aparece con porcentaje en ninguna parte del sitio.
- [ ] Perfil/sobre mí y pie de página muestran una sola línea con el texto exacto «Español nativo · Inglés intermedio (B1)».
- [ ] El menú principal muestra exactamente «Inicio», «Experiencia», «Proyectos» y «Contacto»; las tres opciones de sección enlazan a sus anclas correctas y «Inicio» lleva al inicio de la landing.
- [ ] La landing mantiene su estilo visual y funciona en móvil sin desbordamiento horizontal.
- [ ] Las reglas de seguridad de Firestore y los documentos existentes fuera de `projects` no fueron modificados; no se borraron datos de skills.
- [ ] Se implementó esta spec después del merge de Spec 001 y no se combinaron ambas implementaciones en un mismo PR.
- [ ] Se verificó y enumeró en la descripción del PR el resultado de cada criterio de aceptación de esta spec.
