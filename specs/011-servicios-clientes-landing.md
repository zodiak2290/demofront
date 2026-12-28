# Spec 011: Sección Servicios para clientes en la landing

## Objetivo
Que un cliente potencial que entre a la landing entienda qué puede contratar
con Alberto y cómo contactarlo, sin confundir la página de reclutadores.

## Contexto
La landing es la ruta `/` y hoy habla sobre todo a reclutadores
(experiencia, skills, contacto). Alberto también quiere ofrecer servicios de
software a empresas. Esta spec agrega esa oferta como sección propia, con
textos honestos sobre su stack y experiencia reales.

**Precios: no se inventan.** Cualquier precio, rango o «desde» que aparezca
lo decide Alberto antes de implementar. Si al implementar no ha fijado
precio, la sección sale sin precios y con llamado a cotizar.

## Ubicación exacta
- Ruta: `/` (landing), sección nueva «Servicios» después de Experiencia y
  antes de Contacto. Enlace «Servicios» en el menú de la landing con ancla a
  la sección.
- Reemplaza: nada; es una sección agregada.
- No toca: hero, skills, experiencia, `/home`, demos de `/componentes/*` ni
  el botón flotante «Pregúntale a mi IA».
- Navegación: el visitante entra por `/`, baja o usa el ancla «Servicios» del
  menú, y el llamado a la acción lleva a la sección Contacto de la misma
  landing. Sin ruta nueva.

## Requisitos
1. Tarjetas de servicio basadas en lo que Alberto sí hace, por ejemplo:
   sitio web para negocio, sistema web a la medida (Angular + Java/Spring
   Boot), y mantenimiento o mejoras de un sistema existente. La lista final
   la confirma Alberto al implementar.
2. Cada tarjeta: título, descripción breve del resultado para el cliente (no
   solo tecnología), y qué incluye en 3-4 puntos cortos.
3. Precio solo si Alberto lo fija: texto exacto que él apruebe, por ejemplo
   «desde $X MXN» o «cotización sin costo». Sin precio aprobado, no se
   muestra ningún número.
4. Llamado a la acción único y claro hacia Contacto (misma landing), sin
   formularios nuevos ni pagos en línea.
5. Textos en ES/EN según idioma activo de la landing, sin prometer plazos,
   garantías ni experiencia que Alberto no tenga.
6. Componentes reutilizables pequeños, estilo de la landing, responsive en
   móvil.

## Fuera de alcance
- Tienda, pagos, agenda de citas o CRM.
- Página separada de servicios o landing de ventas aparte.
- Contactar prospectos; eso va por otro canal y con decisión de Alberto.

## Criterios de aceptación
- [ ] La landing muestra «Servicios» entre Experiencia y Contacto, con ancla
      en el menú.
- [ ] Servicios descritos coinciden con el stack y experiencia reales.
- [ ] Ningún precio aparece sin aprobación explícita de Alberto.
- [ ] El llamado a la acción lleva a Contacto en la misma página.
- [ ] Textos ES/EN según idioma activo; responsive en móvil.
- [ ] `/home` y demos sin cambios.
- [ ] PR enumera el resultado de cada criterio.
