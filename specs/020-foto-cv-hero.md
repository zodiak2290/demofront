# Spec 020: Foto y CV visible en el hero

## Objetivo
Que el hero de la landing muestre foto profesional y botón «Descargar CV»
visible sin scroll, junto a los CTAs actuales. Complementa las specs 008
(CV descargable) y 009 (foto real) fijando su ubicación en el hero.

## Ubicación exacta
- Landing `/`, hero, sin tapar la órbita ni los botones del chat/WhatsApp.
- Reemplaza: parte del espacio visual del hero; el núcleo orbital puede
  convivir o reducirse según diseño que Alberto apruebe en preview.
- No toca: secciones siguientes ni /home.
- Navegación: CV descarga PDF ES/EN según idioma activo.

## Requisitos
1. Foto elegida por Alberto, optimizada y responsive (spec 009).
2. CV PDF como asset del dominio, versión confirmada por Alberto (spec 008).
3. Datos duros en una línea: años, stack principal, remoto desde Oaxaca,
   disponibilidad si Alberto la define.
4. Verificar en preview móvil y escritorio, claro y oscuro.

## Criterios de aceptación
- [ ] Foto y «Descargar CV» visibles sin scroll en móvil y escritorio.
- [ ] Descarga funciona en ES y EN.
- [ ] PR enumera el resultado de cada criterio.
