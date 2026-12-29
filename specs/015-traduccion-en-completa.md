# Spec 015: Completar la traducción al inglés

## Objetivo
Que al cambiar a EN no quede texto en español: hoy cambian los títulos pero
categorías/descripciones de habilidades y bullets de experiencia quedan en
español (revisión web 2026-12-28).

## Ubicación exacta
- Landing `/` completa (habilidades, experiencia, proyectos, acerca de,
  contacto), `/home`, demos /componentes/* y sidebar.
- Reemplaza: textos fijos en español por claves i18n con su traducción EN.
- No toca: contenido ES, diseño, rutas.
- Navegación: selector ES/EN igual que hoy.

## Requisitos
1. Auditar es.json vs en.json: mismas claves, sin valores en español en en.json.
2. Mover a i18n cualquier texto visible hardcodeado en plantillas.
3. Traducir con el posicionamiento acordado, sin inflar experiencia
   (inglés B1 honesto donde se mencione).
4. Verificar en preview en EN sección por sección, móvil y escritorio.

## Criterios de aceptación
- [ ] En EN no se ve texto en español en landing, /home ni demos.
- [ ] es.json y en.json con el mismo juego de claves.
- [ ] PR enumera el resultado de cada criterio.
