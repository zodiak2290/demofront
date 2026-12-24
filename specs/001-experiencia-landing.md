# Spec 001: Experiencia profesional en la landing

## Objetivo

Incorporar a la landing una sección de experiencia profesional obtenida de la misma fuente de Firestore que ya usa `/experience`, retirar la experiencia de la navegación del panel legado y conservar `/experience` como vista de trayectoria completa.

## Contexto

El portafolio está implementado en Angular y se publica en Firebase Hosting. La experiencia profesional vive actualmente solo en `/experience`, dentro de una interfaz tipo admin. Los documentos de experiencia ya se obtienen de Firestore. La landing es la referencia visual para esta nueva sección. No deben duplicarse datos ni crearse colecciones nuevas.

La estructura concreta de los documentos y los nombres de sus campos deben verificarse en el código y en Firestore antes de implementar. Esta spec solo autoriza añadir el campo opcional `logoUrl` a los documentos de experiencia; no autoriza cambios a reglas ni otros cambios de esquema.

## Requisitos

1. Reutilizar la misma fuente y lectura existente de experiencia en Firestore. No hardcodear empleos ni crear otra colección. Si la lectura está acoplada al componente de `/experience`, extraerla a un `ExperienceService` compartido que exponga un `Observable` y usarlo tanto en `/experience` como en la landing.
2. Después de la sección de habilidades de la landing, mostrar una sección «Experiencia profesional» con los cuatro puestos más recientes, leídos de Firestore y ordenados por fecha de fin descendente; el puesto actual, si existe, aparece primero. Cada puesto muestra empresa, título del puesto, fechas y de dos a tres logros o responsabilidades del documento correspondiente. No inventar ni duplicar contenido que no exista en los documentos.
3. Añadir un botón «Ver trayectoria completa» que navegue a `/experience`. Esa ruta seguirá mostrando la línea de tiempo completa y seguirá usando los datos de Firestore.
4. Añadir «Experiencia» al menú principal de la landing como enlace ancla a la nueva sección.
5. Identificación de empresas:
   - Añadir a cada documento de experiencia únicamente el campo opcional `logoUrl` cuando se actualice el documento para este propósito; no cambiar otros campos, colecciones ni reglas de seguridad.
   - Buscar los logos oficiales en el sitio oficial de la empresa o Wikimedia Commons. Descargar los recursos confiables como PNG o SVG transparente en `src/assets/logos/`, conservar sus colores y proporciones originales y documentar para cada archivo la empresa, URL de origen y licencia/atribución requerida, si aplica.
   - Mostrar los logos pequeños, en escala de grises y con opacidad reducida junto al nombre de la empresa, solo como identificación. No estirar ni deformar la imagen.
   - Mostrar el logo oficial de Santander asociado al empleo en NEORIS / Santander. Si la descripción del documento identifica a CEMEX como cliente (como en el registro de NEORIS), mostrar también su logo oficial junto al de Santander; cuando haya logo visible no repetir el nombre como texto.
   - Si no se encuentra una fuente confiable para un empleador, mostrar sus iniciales en un círculo con color del tema y dejar constancia de que se usó el fallback.
   - Incluir en el resumen del PR una lista de cada empresa, el logo o fallback aplicado y su fuente verificable.
6. Mantener el estilo visual de la landing (tarjetas, tipografía y colores); no trasladar el estilo del panel admin. La sección debe adaptarse a móvil sin desbordamiento ni pérdida de contenido.
7. Mientras llega la respuesta de Firestore, mostrar un estado de carga breve y perceptible. Si la colección está vacía, mostrar un estado vacío amigable; la página y las demás secciones deben seguir renderizando.
8. Mantener intacta la línea de tiempo completa en `/experience`. No cambiar las reglas de seguridad de Firestore ni la estructura de datos, excepto por el campo opcional `logoUrl` especificado en el requisito 5.

## Fuera de alcance

- Rediseñar el panel admin o reemplazar la línea de tiempo completa de `/experience`.
- Crear o migrar colecciones, modificar reglas de seguridad, cambiar campos existentes o duplicar documentos de experiencia.
- Incluir empleos de ejemplo, logros inventados o logos no verificables.
- Cambiar otras secciones de la landing, incluidas habilidades, idiomas, proyectos o contacto.
- Implementar la spec 002 o combinar sus cambios en la misma rama/PR.

## Criterios de aceptación

- [ ] La landing obtiene la experiencia desde Firestore mediante la lectura compartida existente; si se necesita extraer la lectura, `ExperienceService` expone un `Observable` utilizado por `/experience` y la landing.
- [ ] La landing muestra como máximo cuatro puestos reales leídos de Firestore, ordenados por fecha de fin descendente, con el puesto actual primero cuando exista; cada tarjeta muestra empresa, puesto, fechas y entre dos y tres logros/responsabilidades tomados del documento.
- [ ] «Ver trayectoria completa» navega a `/experience`, y dicha ruta sigue mostrando la línea de tiempo completa desde Firestore.
- [ ] El menú principal de la landing muestra «Experiencia» y su acción desplaza al ancla de la nueva sección sin navegar fuera de la landing.
- [ ] Solo se añadieron los `logoUrl` opcionales autorizados; no se crearon colecciones ni se modificaron reglas ni otros campos de Firestore.
- [ ] Los logos mostrados proceden de fuentes oficiales o Wikimedia Commons, están guardados en `src/assets/logos/`, conservan proporción y color originales como archivos, y se renderizan pequeños en escala de grises y con opacidad reducida.
- [ ] El registro de NEORIS muestra los logos oficiales de Santander y CEMEX cuando sus datos de Firestore identifican esa relación; si hay logo visible, no se repite el nombre de la empresa como texto. Cada empresa sin fuente confiable se muestra con iniciales en un círculo de color temático.
- [ ] La descripción del PR lista por empresa el logo/fallback y su URL de origen; si no hubo cambios de Firestore autorizados o no se pudo verificar una fuente, lo indica explícitamente.
- [ ] La sección respeta la tipografía, colores y tarjetas de la landing y funciona en anchos móviles sin desbordamiento horizontal.
- [ ] Se ve un estado de carga durante la lectura; con colección vacía se muestra un estado vacío y el resto de la landing no falla.
- [ ] Se verificó y enumeró en la descripción del PR el resultado de cada criterio de aceptación de esta spec.
