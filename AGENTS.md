# Reglas del proyecto

- Este repositorio contiene un portafolio Angular desplegado en Firebase Hosting; los datos del portafolio viven en Firestore. Nunca hardcodees datos que ya existen en Firestore: reutiliza la lectura existente o extráela a un servicio compartido.
- Usa el estilo visual de la landing como referencia para nuevas experiencias del portafolio. El panel admin es legado; no copies su estilo visual a la landing.
- Trabaja una spec por rama y por pull request. No mezcles cambios que implementen dos specs en una misma rama o PR.
- Antes de cerrar una tarea, verifica cada criterio de aceptación de su spec y enuméralos en la descripción del PR con el resultado de la verificación.
- No cambies las reglas de seguridad de Firestore ni la estructura de sus colecciones salvo que la spec correspondiente lo pida explícitamente. Los campos opcionales permitidos por una spec no autorizan cambios adicionales al esquema.
- Construye la UI con componentes Angular reutilizables lo más que se pueda: componentes pequeños, de una sola responsabilidad, con @Input/@Output (o signals) y sin lógica de negocio dentro. La lógica va en servicios o en las clases del patrón. Antes de crear un componente nuevo, revisa si ya existe uno parecido en el proyecto y reutilízalo o extiéndelo. Nada de componentes gigantes que mezclen vista, datos y reglas.
