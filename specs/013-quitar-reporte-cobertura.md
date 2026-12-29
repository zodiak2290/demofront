# Spec 013: Quitar el reporte de cobertura del sitio

## Objetivo
Retirar del portafolio el enlace al reporte de cobertura de pruebas, que hoy
lleva a una página 404, para que ningún visitante se tope con un enlace roto.

## Contexto
El sidebar (`src/app/components/sidebar/sidebar.component.html`) tiene un
enlace «Coverage Report» / «Reporte de cobertura» (clave i18n
`menu.coverage`) que apunta a `/coverage/index.html` en pestaña nueva. Ese
reporte no se publica con el sitio, así que en producción da 404. Además
`firebase.json` trae una regla rewrite de `/coverage/**` hacia
`/coverage/index.html`, que solo sirve a ese enlace roto. Decisión de
Alberto (2026-12-28): quitarlo, no repararlo ni publicar el reporte.

## Ubicación exacta
- Dónde se ve: sidebar del panel (visible en `/home` y demos de
  `/componentes/*`), ítem de menú con ícono de gráfica.
- Reemplaza: ese ítem de menú desaparece; el resto del sidebar queda igual y
  en el mismo orden.
- No toca: landing `/`, chat IA de `/home`, demos, ni la generación de
  cobertura en pruebas locales/CI (`karma-coverage` en `src/karma.conf.js`
  y `package.json` se quedan; esto solo quita la exposición pública).
- Navegación: ya no hay forma de llegar a `/coverage/index.html` desde la
  interfaz; escribir la URL a mano deja de tener rewrite propio.

## Requisitos
1. Quitar el ítem «Coverage Report» del sidebar
   (`sidebar.component.html`), sin dejar huecos ni separadores huérfanos.
2. Quitar la clave `menu.coverage` de `src/assets/i18n/es.json` y
   `src/assets/i18n/en.json` si ya nadie la usa; verificar con búsqueda que
   no quedan referencias.
3. Quitar la regla rewrite `/coverage/**` de `firebase.json`, conservando
   intactas las demás reglas (incluida la de `/api/chat-ia` si sigue ahí).
4. Si existe carpeta `coverage/` versionada o copiada a assets para publicar,
   reportarla en el PR y retirarla de lo que se despliega; el reporte local
   de pruebas puede seguir generándose fuera del despliegue.
5. Actualizar o quitar cualquier prueba unitaria que espere el enlace de
   cobertura en el sidebar.
6. Verificar en el preview que el sidebar ya no muestra el ítem y que
   `/home` y las demos se ven igual que antes.

## Fuera de alcance
- Publicar el reporte de cobertura de verdad o enlazarlo a un servicio
  externo.
- Quitar karma-coverage o cambiar cómo se corren las pruebas.
- Limpiar otros enlaces del sidebar; eso va en su propia spec si aplica
  (ver Spec 010 para `/settings`).

## Criterios de aceptación
- [ ] El sidebar ya no muestra «Coverage Report» / «Reporte de cobertura».
- [ ] Sin referencias a `menu.coverage` ni a `/coverage/index.html` en la
      interfaz.
- [ ] `firebase.json` sin la regla `/coverage/**` y con el resto intacto.
- [ ] Pruebas del sidebar actualizadas y pasando; cobertura local/CI sigue
      generándose igual.
- [ ] Landing `/`, `/home` y demos sin cambios visibles salvo el ítem
      retirado.
- [ ] PR enumera el resultado de cada criterio.
