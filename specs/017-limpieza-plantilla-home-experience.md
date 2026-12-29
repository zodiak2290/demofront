# Spec 017: Limpiar restos de plantilla en /home y /experience

## Objetivo
Quitar los restos de la plantilla admin que rompen la marca personal:
«Copyright © Your Website 2026», notificaciones falsas 5+/7, usuario
«undefined» al cargar, y errores de captura en /experience
(«FullSatck», «Material Desig», «proporcinaba», «version 1.5»).

## Ubicación exacta
- /home (topbar, footer) y /experience (textos y scroll interno).
- Reemplaza: textos de plantilla por nombre/marca de Alberto o se retiran;
  notificaciones falsas desaparecen si no hay función real detrás.
- No toca: chat IA de /home, datos de experiencia salvo ortografía.
- Navegación: sin cambios.

## Requisitos
1. Footer con © Alberto Martínez y año dinámico.
2. Sin badges de notificaciones inventados; sin «undefined» en ningún estado
   de carga (mostrar nombre o nada).
3. Corregir ortografía de /experience y revisar la línea de tiempo completa.
4. /home sin espacio vacío dominante: el chat como contenido principal.
5. Verificar en preview /home y /experience, móvil y escritorio.

## Criterios de aceptación
- [ ] Sin «Your Website», notificaciones falsas ni «undefined».
- [ ] /experience sin errores de captura conocidos.
- [ ] PR enumera el resultado de cada criterio.
