# Spec 008: CV descargable en la landing (ES/EN)

## Objetivo
Que un reclutador pueda descargar el CV de Alberto en PDF, en español o en
inglés, directamente desde la landing, sin pedirlo por correo.

## Contexto
La landing es la ruta `/` (componente landing, carga diferida en
`src/app/route/route-routing.module.ts`). Hoy no hay ningún enlace de descarga
de CV en la página. Alberto tiene CV en español y CV en inglés corregido
(título Fullstack); los archivos finales que se publiquen los confirma él
antes de implementar, no se sube ninguna versión sin su visto bueno.

## Ubicación exacta
- Ruta: `/` (landing). Botones en el hero, junto a los llamados a la acción
  existentes, y un enlace repetido en la sección Contacto de la misma landing.
- Reemplaza: nada. Es un agregado; no se quita ningún elemento actual.
- No toca: `/home` (chat IA), demos de `/componentes/*`, sidebar, experiencia,
  skills ni el botón flotante «Pregúntale a mi IA».
- Navegación: el visitante entra por `/`, descarga el PDF en la misma pestaña
  o en una nueva y sigue en la landing; no hay ruta nueva.

## Requisitos
1. Dos descargas: «Descargar CV (ES)» y «Download CV (EN)», o un solo botón
   que descargue el CV del idioma activo de la landing con opción visible de
   cambiar al otro idioma. El texto sigue el idioma activo (ES/EN) igual que el
   resto de la landing.
2. Los PDF viven como assets estáticos del sitio (por ejemplo
   `src/assets/cv/alberto-martinez-cv-es.pdf` y
   `src/assets/cv/alberto-martinez-cv-en.pdf`), servidos por el mismo hosting,
   sin depender de enlaces temporales externos.
3. Nombre de archivo descargado claro: `Alberto_Martinez_CV_ES.pdf` y
   `Alberto_Martinez_CV_EN.pdf`.
4. Solo se publican las versiones que Alberto confirme como vigentes al
   implementar. Si el CV cambia después, actualizar el asset es parte de esta
   spec, no se deja una versión vieja conviviendo.
5. Componente reutilizable pequeño para el botón/enlace de descarga, sin
   lógica de negocio dentro, reutilizando estilos existentes de la landing.
6. Responsive en móvil: botones tocables sin desbordamiento en el hero y en
   Contacto.

## Fuera de alcance
- Generar el CV desde la página o desde datos de Firebase.
- Formulario previo, registro o correo para descargar.
- Cambiar el contenido del CV; eso lo decide Alberto fuera de esta spec.

## Criterios de aceptación
- [ ] En `/` se ven las descargas ES y EN en hero y en Contacto.
- [ ] Cada descarga entrega el PDF correcto en su idioma, confirmado por
      Alberto como versión vigente.
- [ ] Los PDF se sirven desde el propio dominio, sin enlaces temporales.
- [ ] Texto de los botones acorde al idioma activo de la landing.
- [ ] `/home`, demos y botón flotante del chat sin cambios.
- [ ] Responsive en móvil sin desbordamiento.
- [ ] PR enumera el resultado de cada criterio.
