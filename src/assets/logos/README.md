# Logotipos de empleadores

Los recursos se descargaron directamente de las páginas oficiales indicadas. La variante negativa (blanca) del logo Santander se adaptó al rojo oficial #EC0000 para que el símbolo y el nombre sean visibles sobre el fondo claro de la tarjeta. La landing conserva proporciones y presenta cada marca sobre una base blanca constante para el contraste entre temas.

| Empresa | Archivo | Fuente | Licencia / atribución |
| --- | --- | --- | --- |
| Advancio | `advancio.svg` | [advancio.com/logo.svg](https://advancio.com/logo.svg), enlazado desde [advancio.com](https://advancio.com/) | Marca oficial de Advancio; todos los derechos reservados en el sitio. Se utiliza únicamente para identificar al empleador. |
| Gobierno del Estado de Nuevo León | `gobierno-nuevo-leon.svg` | [recursos.digital.nl.gob.mx/assets/img/logos/logo_leondorado.svg](https://recursos.digital.nl.gob.mx/assets/img/logos/logo_leondorado.svg), sitio oficial [nl.gob.mx](https://nl.gob.mx/) | El pie del sitio oficial señala CC BY-NC-SA 4.0. Atribución: Gobierno del Estado de Nuevo León. |
| Santander | `santander.svg` | [Santander_Logo.svg](https://www.santander.com/content/dam/santander-com/images/Santander_Logo.svg), sitio oficial [santander.com](https://www.santander.com/) | Marca oficial de Banco Santander; todos los derechos reservados. Se utiliza para identificar el empleo NEORIS / Santander referido por el usuario. |
| CEMEX | `cemex.png` | [cemex-logo-color.png](https://www.cemex.com/documents/44331/0/cemex-logo-color.png/dccb410e-9679-d6e9-2074-504c6147e6d2?version=1.0), recurso enlazado en [cemex.com](https://www.cemex.com/) | Marca oficial CEMEX; todos los derechos reservados. Se muestra en el registro NEORIS cuya descripción de Firestore menciona desarrollo frontend para CEMEX. |
| Futurité, Famsa y demás empleadores sin logo adecuado verificado para esta selección | — | — | Fallback de iniciales con los colores del tema; no se copió ningún recurso no confiable. El SVG oficial de Futurité encontrado es una variante de footer blanca, ilegible en la tarjeta clara sin alterar el original. |

La colección `Empresas` no se modificó desde esta tarea. Los documentos actuales no contienen `logoUrl`; el componente prefiere ese campo si está presente y usa los assets oficiales anteriores mientras no lo esté. No se cambiaron reglas de Firestore ni otros campos/documentos.
