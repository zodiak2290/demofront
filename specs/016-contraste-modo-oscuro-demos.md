# Spec 016: Contraste del modo oscuro en demos y sidebar

## Objetivo
Corregir el modo oscuro fuera de la landing: en Decorator y Strategy el H1
y parte del código quedan casi invisibles (texto oscuro sobre fondo oscuro)
y el ítem activo del sidebar se ve blanco sobre blanco (revisión 2026-12-28).

## Ubicación exacta
- Demos /componentes/decorator, /componentes/strategy (y State cuando entre),
  sidebar del panel, /home.
- Reemplaza: colores fijos por variables de tema con contraste suficiente
  en claro y oscuro.
- No toca: lógica de las demos ni la landing, que ya se ve bien.
- Navegación: sin cambios; el tema elegido persiste entre páginas.

## Requisitos
1. Revisar el CSS compartido de demos (src/app/shared/) y el del sidebar.
2. Contraste mínimo legible (WCAG AA) en títulos, código y menú activo.
3. Etiquetas de la órbita en landing oscura: que no queden de cabeza ni
   recortadas; respetar prefers-reduced-motion.
4. Verificar en preview alternando tema en cada demo, móvil y escritorio.

## Criterios de aceptación
- [ ] Demos legibles en oscuro y claro, sin texto invisible.
- [ ] Ítem activo del sidebar visible en ambos temas.
- [ ] PR enumera el resultado de cada criterio.
