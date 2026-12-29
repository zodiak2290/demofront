# Spec 014: Unificar fechas de Santander (abr 2025)

## Objetivo
Que landing, /experience y el chat IA digan lo mismo: Santander desde
abril de 2025. Hoy la landing y /experience dicen abr 2026 (revisión web
2026-12-28) y el chat responde abr 2025, que es lo correcto según el CV.

## Ubicación exacta
- Landing `/` sección Experiencia, `/experience` línea de tiempo, y contexto
  del chat IA (worker/src/constantes/).
- Reemplaza: «abr 2026» por «abr 2025» donde aparezca como inicio en
  Santander; el hueco mar 2025–abr 2026 desaparece.
- No toca: demás empleos, diseño, ni el resto del contexto del chat.
- Navegación: sin cambios.

## Requisitos
1. Localizar la fuente de datos de experiencia (¿código, Firebase?) y corregir
   ahí, no solo en la vista.
2. Verificar que CEMEX ene 2023–mar 2025 y Santander abr 2025–actualidad
   quedan contiguos en landing y /experience, en ES y EN.
3. Confirmar que el chat sigue respondiendo abr 2025.
4. Revisar de paso los empleos simultáneos sept 2020–mar 2021 en /experience
   (Futurite e Indautosoft): aclarar si fueron paralelos/freelance o corregir.

## Criterios de aceptación
- [ ] Landing y /experience muestran Santander abr 2025–actualidad.
- [ ] Chat IA y sitio coinciden en la fecha.
- [ ] Sin hueco sin explicar entre CEMEX y Santander.
- [ ] PR enumera el resultado de cada criterio.
