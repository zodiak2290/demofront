# Spec 009: Foto real en el hero de la landing

## Objetivo
Mostrar una foto real de Alberto en el hero de la landing para que
reclutadores y clientes pongan cara al portafolio.

## Contexto
La landing es la ruta `/`. Hoy el hero no muestra foto real de Alberto.
La foto que se use la elige y la entrega Alberto; no se genera ni se
sustituye por una imagen de stock o ilustración sin su decisión.

## Ubicación exacta
- Ruta: `/` (landing), sección hero, junto al nombre y título Fullstack.
- Reemplaza: el espacio visual actual del hero donde iría la foto (si hoy hay
  un marcador, avatar genérico o ilustración, ese elemento se sustituye; si
  no hay ninguno, se agrega sin mover el resto del contenido).
- No toca: `/home`, demos de `/componentes/*`, sidebar, experiencia, skills,
  contacto ni el botón flotante «Pregúntale a mi IA».
- Navegación: sin cambios; la foto es parte de `/`, no crea ruta nueva.

## Requisitos
1. Foto real entregada por Alberto, guardada como asset estático optimizado
   para web (formato y peso razonables para no frenar la carga de la landing;
   dimensiones acordes al tamaño mostrado, con variante para pantallas de
   alta densidad si aplica).
2. Recorte y encuadre cuidados: rostro visible, sin deformar proporciones.
   Forma (circular o rectangular con esquinas redondeadas) acorde al diseño
   actual de la landing.
3. Texto alternativo accesible en ES/EN según idioma activo, por ejemplo
   «Alberto Martínez, Fullstack Developer» / «Alberto Martínez, Fullstack
   Developer».
4. Si la imagen falla al cargar, el hero se sigue viendo bien (sin hueco roto
   ni desplazamiento del contenido).
5. Responsive: en móvil la foto se adapta sin tapar el nombre, el título ni
   los botones del hero, incluido el de descarga de CV si la Spec 008 ya
   está implementada.

## Fuera de alcance
- Sesión de fotos, edición fotográfica o fondo nuevo; solo optimización web.
- Cambiar la foto de perfil de LinkedIn u otras redes.
- Galería o sección «Sobre mí» nueva.

## Criterios de aceptación
- [ ] El hero de `/` muestra la foto real elegida por Alberto.
- [ ] Sin deformación, con texto alternativo en el idioma activo.
- [ ] La landing no se frena de forma notable por el peso de la imagen.
- [ ] En móvil no tapa nombre, título ni botones.
- [ ] `/home` y demos sin cambios.
- [ ] PR enumera el resultado de cada criterio.
