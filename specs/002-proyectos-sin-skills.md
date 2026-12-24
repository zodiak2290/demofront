# Spec 002: Proyectos destacados en landing, skills e idiomas fuera del home

## Objetivo
Agregar «Proyectos destacados» a la landing y sacar del home las secciones de skills con porcentajes e idiomas con barras. Las skills que ya se muestran en la landing se quedan exactamente como están.

## Contexto
Portafolio Angular en Firebase Hosting, datos en Firestore. La landing es la referencia visual; el home/panel admin es legado. Se implementa después de mergear Spec 001, en rama y PR separados.

Los proyectos se leen de la colección `projects` en Firestore con campos: title, tagline, problem, solution, role, stack (arreglo), demoUrl, repoUrl, imageUrl, order. Si no existe, se crea y se siembran: Constructor de formularios dinámicos, RACC (demo https://racc-cartas.web.app), guía «50 Things You Must Do in Oaxaca» (Kindle) y serie de videos de patrones de diseño en Python (YouTube). Sin inventar URLs ni datos; enlaces no disponibles se omiten. No se modifican reglas de Firestore ni se borran datos existentes.

## Requisitos
1. La sección de skills de la landing NO se toca: queda tal cual está hoy, con su mismo diseño y datos.
2. En el home se quitan la sección de skills con porcentajes y la sección de idiomas con barras. Los datos en Firestore no se borran, solo dejan de mostrarse ahí.
3. Agregar en la landing, después de Experiencia, la sección «Proyectos destacados» con 3-4 tarjetas desde la colección `projects`.
4. Cada tarjeta: imagen si hay imageUrl o degradado con el título; título, tagline, problema y solución en 1-2 líneas, rol, stack como chips y botones «Ver demo»/«Ver código» solo si existe la URL.
5. El idioma se mueve a la landing en una sola línea en perfil/sobre mí y en el pie: «Español nativo · Inglés intermedio (B1)». Sin barras.
6. Menú principal de la landing: Inicio, Experiencia, Proyectos, Contacto, con anclas correctas.
7. Estilo de la landing, responsive en móvil, estado de carga breve y manejo de colección vacía/error sin romper la página.
8. No cambiar reglas de seguridad de Firestore ni borrar documentos existentes.

## Fuera de alcance
- Tocar la sección de skills de la landing.
- Implementar antes del merge de Spec 001.
- Cambiar contacto, migrar datos de skills/idiomas o sembrar otros proyectos.

## Criterios de aceptación
- [ ] Skills de la landing idénticas a como estaban.
- [ ] Home sin sección de skills ni de idiomas; datos en Firestore intactos.
- [ ] Landing muestra 3-4 proyectos desde `projects` con carga y estado vacío seguros.
- [ ] Tarjetas con imagen/degradado, título, tagline, problema, solución, rol y chips; botones solo con URL existente; demo RACC a https://racc-cartas.web.app.
- [ ] «Español nativo · Inglés intermedio (B1)» en perfil y pie, sin barras.
- [ ] Menú: Inicio, Experiencia, Proyectos, Contacto con anclas correctas.
- [ ] Responsive en móvil sin desbordamiento; reglas de Firestore sin cambios.
- [ ] PR enumera el resultado de cada criterio.