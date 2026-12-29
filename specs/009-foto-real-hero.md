# Spec 009/020 — Foto profesional en el hero

## Objetivo
Mostrar la foto profesional de Alberto (camisa formal negra, busto, fondo neutro,
generada a partir de su foto y aprobada por él el 2026-12-29) en el hero de la
landing para generar confianza ante reclutadores y clientes.

## Ubicación
- Ruta: `/` (landing), sección hero, dentro del núcleo orbital (`.planet-core`),
  reemplazando el monograma "AM </>".
- Navegación: sin cambios; las órbitas de skills y el caption se conservan.
- No toca: resto de secciones, /home, demos, chat IA, botones flotantes.

## Asset
- `src/assets/alberto-martinez.svg`: foto recortada cuadrada (cabeza y hombros),
  560×560, WebP optimizado (~10 KB) embebido en SVG porque el conector de GitHub
  solo sube archivos de texto UTF-8, no binarios. Se sirve como asset propio del
  dominio vía la carpeta `src/assets` ya declarada en `angular.json`.

## Criterios de aceptación
1. La foto se ve circular dentro del núcleo orbital en escritorio y móvil.
2. Responsive: ~264 px máximo en escritorio, 196 px en pantallas ≤700 px.
3. `alt` con su nombre, dimensiones declaradas y `fetchpriority="high"`.
4. Sin deformación: `object-fit: cover` centrado en el rostro.
5. Checks del PR en verde y preview verificable en `/`.
