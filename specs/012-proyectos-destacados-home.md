# Spec 012: Proyectos destacados en /home desde Firebase

## Objetivo
Mostrar proyectos destacados dentro de `/home`, leídos desde Firebase, para
que quien entre al panel vea trabajo real además del chat IA.

## Contexto y decisiones ya tomadas
- Esta spec actualiza la Spec 002, cuya versión en el repo quedó vieja:
  ubicaba los proyectos en la landing y sembraba la guía de Oaxaca y los
  videos de TikTok. **Eso ya no aplica.** Decisión de Alberto (2026-12-24):
  la guía «50 Things You Must Do in Oaxaca» y lo de TikTok/videos quedan
  **excluidos** de los proyectos destacados por no ser relevantes para su
  trabajo, y los proyectos deben salir de Firebase.
- Hoy `/home` muestra solo el chat IA (Spec 006); skills e idiomas se
  quitaron de `/home` y no vuelven con esta spec.
- **Fuente de datos sin confirmar:** en el proyecto Firebase
  `angulardemo-68c02` no hay Cloud Firestore creado, así que los datos
  actuales de experiencia/skills vienen de otra parte (posiblemente Realtime
  Database o código). Antes de implementar hay que confirmar la fuente real
  y decidir con Alberto: usar esa misma fuente para proyectos, o crear
  Firestore. No se crea Firestore ni se cargan proyectos sin esa confirmación.

## Ubicación exacta
- Ruta: `/home`, sección «Proyectos destacados» debajo del chat IA.
- Reemplaza: nada de lo que hoy hay en `/home`; el chat IA se queda arriba,
  intacto. No regresan skills con porcentajes ni idiomas con barras.
- No toca: landing `/` (sus skills y experiencia quedan como están), demos de
  `/componentes/*`, sidebar salvo que haga falta un ancla, ni el Worker del
  chat.
- Navegación: se llega a `/home` como hoy (botón flotante de la landing o
  menú); los botones de cada proyecto abren demo/código en pestaña nueva y el
  visitante regresa a `/home` sin perder el chat.

## Requisitos
1. Confirmar primero la fuente de datos en Firebase (ver contexto) y dejarla
   escrita en el PR. La lectura de proyectos usa esa fuente confirmada.
2. Colección/nodo de proyectos con campos: título, descripción corta,
   problema y solución en 1-2 líneas, rol, stack (arreglo), demoUrl,
   repoUrl, imageUrl y orden. Enlaces no disponibles se omiten, sin inventar
   URLs ni datos.
3. Semilla inicial propuesta, a confirmar por Alberto al implementar:
   constructor de formularios dinámicos, RACC y las demos de patrones
   Decorator/Strategy de este mismo sitio. **Excluidos siempre:** guía de
   Oaxaca y TikTok/videos.
4. Cada tarjeta: imagen si hay imageUrl o degradado con el título; título,
   descripción, rol, stack como chips y botones «Ver demo»/«Ver código» solo
   si existe la URL.
5. Estados seguros: carga breve, colección vacía y error de lectura sin
   romper `/home` ni el chat IA.
6. Textos ES/EN según idioma activo cuando el dato lo permita; si el proyecto
   solo tiene texto en un idioma, se muestra tal cual sin inventar traducción.
7. No cambiar reglas de seguridad de Firebase ni borrar datos existentes sin
   decisión de Alberto.
8. Componentes reutilizables pequeños, responsive en móvil.

## Fuera de alcance
- Mover proyectos a la landing o tocar sus skills.
- Incluir la guía de Oaxaca o TikTok/videos, aunque existan datos de ellos.
- Crear Firestore o migrar datos antes de confirmar la fuente real.

## Criterios de aceptación
- [ ] Fuente de datos de Firebase confirmada y escrita en el PR antes de
      implementar la lectura.
- [ ] `/home` muestra proyectos destacados debajo del chat IA, leídos de
      Firebase.
- [ ] Guía de Oaxaca y TikTok/videos no aparecen.
- [ ] Chat IA de `/home` sigue funcionando igual; sin skills ni idiomas de
      vuelta.
- [ ] Tarjetas con botones solo cuando hay URL; estados de carga, vacío y
      error seguros.
- [ ] Landing `/` sin cambios; reglas y datos de Firebase intactos salvo lo
      acordado.
- [ ] Responsive en móvil sin desbordamiento.
- [ ] PR enumera el resultado de cada criterio.
