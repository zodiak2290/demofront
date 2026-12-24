# Spec 004: Correcciones de landing, idioma y SEO

## Objetivo

Corregir la información visible de la trayectoria profesional, establecer español como idioma inicial y añadir metadatos SEO y Open Graph del portafolio sin modificar el diseño ni las reglas de Firestore.

## Contexto

La corrección afecta a la landing y a los metadatos globales de la aplicación Angular publicada en Firebase Hosting. Los datos profesionales viven en Firestore y deben corregirse allí, sin duplicarlos ni hardcodearlos en componentes. El título del sitio, la descripción y los metadatos sociales deben apuntar a `https://albertomartinez.dev/`.

Esta spec no autoriza cambios visuales ni modificaciones de reglas o estructura de Firestore, salvo la corrección necesaria del registro profesional correspondiente a Santander.

## Requisitos

1. Identificar en la colección existente de experiencias el documento correspondiente a Santander/NEORIS y establecer en Firestore únicamente que su fecha inicial es abril de 2025. No agregar una experiencia ficticia, no duplicar el registro, no cambiar otros campos del documento y no modificar empleos distintos.
2. Mantener la experiencia actual o posición vigente consistente con la fecha de inicio corregida: si el documento no representa ya un puesto actual, no inferir ni cambiar su estado sin confirmar la especificación correspondiente. La implementación debe reflejar la fecha desde Firestore en la landing y conservar la lectura compartida existente.
3. Configurar español como idioma predeterminado de la aplicación cuando no exista una preferencia válida guardada por el usuario. No hardcodear otra traducción o contenido profesional en la interfaz; reutilizar las claves de i18n existentes.
4. Si existe una preferencia de idioma guardada y es válida (`es` o `en`), conservarla como selección del usuario. Solo cuando no exista preferencia válida debe aplicarse español sin limpiar ni alterar datos de Firestore.
5. Establecer el título de pestaña del sitio en exactamente `Alberto Martínez — Fullstack Developer` en todos los estados de la landing y las vistas sin título propio. Mantener títulos específicos solo cuando una vista ya tenga una definición funcional propia.
6. Añadir una meta description visible para motores de búsqueda con una descripción profesional en español coherente con el portafolio. También definir Open Graph con `og:title` igual al título de pestaña, `og:description` igual a la meta description, `og:url` con valor `https://albertomartinez.dev/` y `og:type` con valor `website`.
7. Definir los metadatos compartidos en la ubicación global apropiada de Angular/HTML, evitando duplicarlos por componente. No agregar una imagen OG falsa o no existente; si no hay una imagen disponible, omitir `og:image`.
8. No modificar CSS, componentes visuales, estructura de landing ni reglas de seguridad de Firestore. No crear colecciones, campos adicionales ni documentos nuevos.

## Fuera de alcance

- Cambiar el diseño, tipografía, colores, espaciado, tarjetas o navegación de la landing.
- Cambiar las reglas de seguridad de Firestore o migrar colecciones.
- Crear documentos adicionales de experiencia o sembrar datos profesionales hardcodeados.
- Cambiar a otro idioma el contenido existente fuera de la preferencia predeterminada.
- Agregar imágenes OG, analytics, schemas JSON-LD u otras integraciones no solicitadas.

## Criterios de aceptación

- [ ] El documento existente de Santander/NEORIS en Firestore tiene fecha inicial igual a abril de 2025 y no se modificaron otros campos profesionales ni reglas/colecciones.
- [ ] La landing obtiene y muestra la fecha corregida desde la fuente compartida de experiencia sin datos hardcodeados de Santander.
- [ ] Al iniciar sin preferencia válida guardada, el idioma aplicado es español y el contenido usa las traducciones existentes de `es.json`.
- [ ] Una preferencia válida existente de `es` o `en` continúa prevaleciendo sobre el idioma predeterminado.
- [ ] La pestaña muestra exactamente `Alberto Martínez — Fullstack Developer` en la landing.
- [ ] Existe una meta description profesional en español y permanece sincronizada con `og:description`.
- [ ] Open Graph contiene `og:title` con el título exacto, `og:description` sincronizada, `og:url` igual a `https://albertomartinez.dev/` y `og:type` igual a `website`.
- [ ] `og:image` no se agrega con una imagen inexistente ni se inventa una URL.
- [ ] No hubo cambios en CSS ni en el diseño de la landing.
- [ ] No se añadieron colecciones, documentos, campos adicionales ni cambios a las reglas de Firestore fuera de la fecha inicial de Santander.
- [ ] Se verificó y enumeró en la descripción del PR el resultado de cada criterio de aceptación de esta spec.
