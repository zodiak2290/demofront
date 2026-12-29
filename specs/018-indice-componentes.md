# Spec 018: Índice de componentes en /componentes

## Objetivo
Una página índice de demos: hoy «Componentes» en la landing salta directo a
Decorator y no hay dónde ver el catálogo completo (revisión 2026-12-28).

## Ubicación exacta
- Nueva ruta /componentes con tarjetas: Constructor de formularios,
  Decorator, Strategy y State (cuando entre), cada una con qué patrón o
  técnica demuestra y enlace a su demo.
- Reemplaza: el enlace «Componentes» de la landing y del sidebar apunta al
  índice; cada demo enlaza de vuelta al índice además de a la landing.
- No toca: las demos existentes ni sus rutas actuales.
- Navegación: landing → /componentes → demo → índice o landing.

## Requisitos
1. Componentes reutilizables pequeños, interfaces/clases/constantes como en
   las demos, responsive móvil, jscpd 0.
2. Textos ES/EN por i18n.
3. Nota: la ruta /dinamycFormView está mal escrita; evaluar renombrarla a
   /componentes/form-builder con redirección, en esta spec o aparte.
4. Tests unitarios del índice y de los enlaces.

## Criterios de aceptación
- [ ] /componentes lista todas las demos con enlace funcionando.
- [ ] Landing y sidebar llegan al índice, no a una demo suelta.
- [ ] PR enumera el resultado de cada criterio.
