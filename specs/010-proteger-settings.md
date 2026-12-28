# Spec 010: Quitar o proteger /settings público

## Objetivo
Que la pantalla de configuración deje de estar abierta a cualquier visitante
del portafolio.

## Contexto
En `src/app/route/route-routing.module.ts` la ruta `settings` carga
`SettingsComponent` sin guard ni autenticación: cualquiera que escriba
`/settings` en albertomartinez.dev entra a una pantalla editable del panel
legado. Es una superficie pública innecesaria en un portafolio para
reclutadores y clientes.

## Ubicación exacta
- Ruta afectada: `/settings`. También revisar si el sidebar o algún menú
  enlaza a ella y ajustar ese enlace según la opción elegida.
- Reemplaza: el acceso público actual a `/settings`.
- No toca: landing `/`, `/home` (chat IA), demos de `/componentes/*`, ni los
  datos que hoy alimentan el sitio. No se borran datos de Firebase en esta
  spec.
- Navegación: tras el cambio, un visitante sin sesión que entre a `/settings`
  no ve la pantalla editable; termina en la landing `/` o en `/login`, según
  la opción elegida.

## Decisión previa de Alberto
Antes de implementar, Alberto elige una de estas dos opciones:
- **A. Quitar la ruta:** se elimina `settings` del routing (y su enlace en
  menús si existe). El componente puede quedar en el repo sin ruta, o
  eliminarse si ya nadie lo usa; eso se confirma al implementar.
- **B. Protegerla:** la ruta se queda pero con guard de autenticación; sin
  sesión redirige a `/login` (o a `/` si Alberto prefiere no mostrar login).

La opción por defecto si no hay respuesta al implementar es la A, por ser la
más simple y no exponer pantalla de acceso.

## Requisitos
1. `/settings` deja de mostrar la pantalla editable a visitantes sin sesión,
   según la opción elegida.
2. Ningún menú visible para visitantes enlaza a una ruta muerta: si se quita
   la ruta, se quita también su enlace; si se protege, el enlace solo se ve
   con sesión o se retira del menú público.
3. Revisar rutas hermanas del panel legado (`/login`, `/registro`,
   `/profile`, `/experience`, `/dinamycFormView`) y reportar en el PR cuáles
   quedan públicas; no se cambian en esta spec sin decisión de Alberto.
4. No borrar datos ni cambiar reglas de Firebase.
5. La landing, `/home` y las demos siguen funcionando igual.

## Fuera de alcance
- Rediseñar el panel legado o migrar su administración.
- Crear cuentas, roles o un admin nuevo.
- Cambiar reglas de seguridad de Firebase.

## Criterios de aceptación
- [ ] Entrar a `/settings` sin sesión no muestra la pantalla editable.
- [ ] Sin enlaces muertos en menús visibles.
- [ ] PR reporta el estado público de las rutas hermanas del panel legado.
- [ ] Landing `/`, `/home` y demos sin cambios de comportamiento.
- [ ] Datos y reglas de Firebase intactos.
- [ ] PR enumera el resultado de cada criterio.
