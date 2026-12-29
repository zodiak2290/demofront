# DemoFront — Portafolio personal de Alberto Martínez

Portafolio web de Alberto Martínez, Fullstack Developer (Angular/TypeScript y Java/Spring Boot), construido con **Angular 19.2** y desplegado en Firebase Hosting.

## Demo en vivo

* [https://albertomartinez.dev/](https://albertomartinez.dev/)

También disponible en Firebase:

* [https://angulardemo-68c02.web.app](https://angulardemo-68c02.web.app)
* [https://angulardemo-68c02.firebaseapp.com](https://angulardemo-68c02.firebaseapp.com)

## Contacto

* Correo: [contacto@albertomartinez.dev](mailto:contacto@albertomartinez.dev)
* LinkedIn: [linkedin.com/in/albonmarvel](https://www.linkedin.com/in/albonmarvel)
* GitHub: [github.com/zodiak2290](https://github.com/zodiak2290)

## Qué incluye

* **Landing** con experiencia profesional, proyectos destacados y contacto, en español e inglés.
* **Chat IA** en `/home` que responde preguntas sobre la experiencia de Alberto (proxy en Cloudflare Worker; la clave de la API nunca va en el cliente).
* **Demos vivos de patrones de diseño** en la sección Componentes:
  * **Decorator — Cafetería** (`/componentes/decorator`): bebidas base con ingredientes que se envuelven como decoradores, precio en vivo y panel interno con la cadena de objetos.
  * **Strategy — Personajes y armas** (`/componentes/strategy`): personajes que cambian de arma en tiempo de ejecución sin recrearse.
  * **State — Pedidos** (`/componentes/state`): pedido de cafetería que cambia de estado (Recibido → Preparando → Listo → Entregado), con cada estado como clase.
* **Botones flotantes** en la landing para el chat IA y WhatsApp.
* Diseño responsive, pensado también para móvil.

## Tecnologías

* Angular 19.2 (componentes standalone)
* TypeScript
* Firebase Hosting y AngularFire
* Cloudflare Worker (proxy del chat IA)
* HTML5 / CSS3

## Requisitos

* Node.js 20.11 o superior (recomendado 22; el `package.json` declara `>=18.0.0`) y npm 8 o superior.

## Instalación y uso

```bash
git clone https://github.com/zodiak2290/demofront.git
cd demofront
npm install
npx ng serve
```

Comandos útiles:

```bash
npm run build   # build de producción
npm test        # pruebas unitarias con cobertura (Karma/Jasmine)
npm run lint    # ESLint
```

## Flujo de trabajo

Los cambios van primero a la rama `develop` mediante pull request; `master` recibe `develop` ya probado y despliega a producción en Firebase Hosting. Las especificaciones de cada cambio viven en `specs/`.
