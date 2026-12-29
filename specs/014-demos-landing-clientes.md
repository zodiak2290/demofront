# Spec 014 — Demos de landing para clientes

## Objetivo

Mostrar a clientes potenciales cómo se vería su página web con ejemplos
completos por profesión, para vender sitios tipo landing con reservas y
contacto por WhatsApp.

## Profesiones elegidas (las más rentables)

1. **Clínicas dentales** — ticket alto por tratamiento y agenda de citas;
   una landing que convierte visitas en citas se paga sola.
2. **Despachos de abogados** — ticket alto y decisión basada en confianza;
   la página es la primera impresión profesional.
3. **Barberías y peluquerías** — muchísimos negocios locales sin web,
   reservas recurrentes y decisión de compra rápida.
4. **Restaurantes** — volumen alto de negocios, menú y pedidos/reservas
   por WhatsApp son el caso de uso diario.

Fotógrafos queda fuera por ahora: menor volumen local y ticket más
esporádico que los cuatro anteriores.

## Ubicación y navegación

- Sección «Demos para tu negocio» en la landing `/`, entre Proyectos y
  Acerca de, con una tarjeta por profesión y enlace en el menú principal.
- Índice en `/demos` con las cuatro tarjetas.
- Cada demo en `/demos/:slug` (`dentistas`, `abogados`, `barberias`,
  `restaurantes`), a pantalla completa sin sidebar ni topbar del panel.
- Cada demo enlaza de vuelta a `/demos` y a la landing `/`.
- El sidebar del panel trae menú colapsable «Landings» con Barber,
  Dentista, Abogados y Restaurantes, enlazando a cada demo.
- Slug desconocido muestra aviso y enlace al índice, sin romper la ruta.

## Contenido de cada demo

- Banner visible: es una demo con datos ficticios.
- Hero con nombre del negocio de ejemplo, eslogan y llamada a la acción.
- Servicios con precios de ejemplo en MXN.
- Testimonios de ejemplo, marcados como ficticios por el banner.
- Contacto de ejemplo: horario, dirección ficticia y botón de WhatsApp
  con número de ejemplo (no es un número real).
- Identidad visual propia y distinta por profesión, sin repetir diseño:
  barbería oscura/dorada industrial, dentista cristal futurista claro,
  abogados clásico serif marino/dorado, restaurante cálido tipo menú.
  Layout, tipografía, colores y presentación de servicios/testimonios
  cambian entre las cuatro.

## Qué no toca

- No cambia precios ni oferta comercial de Alberto: los precios de las
  demos son del negocio ficticio, no cotización de la página web.
- No toca el chat IA, las demos de patrones ni `/home`.
- Sin backend ni formularios que envíen datos; todo es contenido estático.

## Construcción

- Datos en `constantes/demos.constantes.ts`, tipos en `interfaces/`.
- Componentes reutilizables pequeños: tarjeta, sección, índice y landing
  de demo alimentada por datos (una plantilla para las cuatro).
- Responsive móvil y escritorio, jscpd en 0, tests unitarios del código
  nuevo con cobertura completa.

## Criterios de aceptación

- [ ] La landing muestra la sección de demos con 4 tarjetas enlazadas.
- [ ] `/demos` lista las 4 profesiones y cada tarjeta abre su demo.
- [ ] Cada `/demos/:slug` muestra hero, servicios con precios,
      testimonios, contacto y WhatsApp de ejemplo, con banner de demo.
- [ ] Slug desconocido no rompe: aviso y vuelta al índice.
- [ ] Las demos se ven sin sidebar/topbar y bien en móvil.
- [ ] Sidebar con menú «Landings» y las 4 demos enlazadas.
- [ ] Las 4 demos con diseño distinto entre sí (no solo el color).
- [ ] jscpd 0 clones y tests del código nuevo en verde.

## Actualización 28-dic (noche, pedida por Alberto)
- Las demos ya NO van en la landing principal `/` (sin sección ni enlace en su menú); quedan solo en el menú «Landings» del sidebar del panel y en el índice `/demos`.
- Nivel visual subido: cada demo trae nav propia, hero con panel visual y elementos flotantes, estadísticas, beneficios, servicios con CTA, especialidades/galería, proceso paso a paso, testimonios con estrellas, FAQ, CTA final, tarjetas de contacto y WhatsApp flotante, con animaciones suaves y respeto a `prefers-reduced-motion`.
- Identidad distinta por profesión: barbería negra/dorada industrial con neón, dentista cristal futurista cian/menta, abogados serif clásico marino/dorado, restaurante cálido crema/terracota con arco y script.
