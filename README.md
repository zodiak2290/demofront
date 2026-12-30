# DemoFront — Portafolio personal de Alberto Martínez

Portafolio web de Alberto Martínez, Fullstack Developer (Angular/TypeScript y Java/Spring Boot), construido con **Angular 21.2** y desplegado en Firebase Hosting.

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
* **Chat IA con RAG** en `/home` que responde preguntas sobre la experiencia de Alberto buscando en su CV y proyectos indexados, con fuentes citadas (Cloudflare Worker + Vectorize; la clave de la API nunca va en el cliente). Ver [Chat IA con RAG](#chat-ia-con-rag).
* **Demos vivos de patrones de diseño** en la sección Componentes:
  * **Decorator — Cafetería** (`/componentes/decorator`): bebidas base con ingredientes que se envuelven como decoradores, precio en vivo y panel interno con la cadena de objetos.
  * **Strategy — Personajes y armas** (`/componentes/strategy`): personajes que cambian de arma en tiempo de ejecución sin recrearse.
  * **State — Pedidos** (`/componentes/state`): pedido de cafetería que cambia de estado (Recibido → Preparando → Listo → Entregado), con cada estado como clase.
* **Botones flotantes** en la landing para el chat IA y WhatsApp.
* Diseño responsive, pensado también para móvil.

## Tecnologías

* Angular 21.2 (componentes standalone)
* TypeScript
* Firebase Hosting y AngularFire
* Cloudflare Worker (chat IA), Workers AI (embeddings) y Vectorize (índice del RAG)
* Gemini (generación de respuestas del chat)
* HTML5 / CSS3

## Requisitos

* Node.js `^20.19.0`, `^22.12.0` o `>=24.0.0`, y npm 8 o superior.

## Instalación y uso

```bash
git clone https://github.com/zodiak2290/demofront.git
cd demofront
npm ci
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

## Chat IA con RAG

El chat de `/home` usa **RAG** (Retrieval-Augmented Generation): en vez de meter todo el perfil en el prompt, busca primero los fragmentos relevantes y el modelo responde solo con esa información, citando las fuentes en la interfaz.

Cómo funciona:

1. **Fuentes**: documentos Markdown versionados en `worker/fuentes/` (perfil, CV en español e inglés y proyectos). Cualquier `.md` que se agregue a esa carpeta entra en la siguiente indexación. No se indexan datos privados.
2. **Indexación**: `worker/scripts/indexar.mjs` parte las fuentes en fragmentos, genera embeddings con Workers AI (`@cf/baai/bge-m3`, 1024 dimensiones) y los guarda en el índice de Cloudflare Vectorize `perfil-alberto`. Es idempotente: reejecutarlo actualiza los fragmentos cambiados y borra los obsoletos.
3. **Consulta**: el Cloudflare Worker genera el embedding de la pregunta, busca los fragmentos más parecidos en Vectorize y se los pasa a Gemini, que responde con grounding estricto (si no hay fragmentos relevantes, dice que no tiene el dato en vez de inventar) y devuelve las fuentes citadas.

### Reindexar las fuentes

Tras editar o agregar documentos en `worker/fuentes/`, desde la carpeta `worker/`:

```bash
CLOUDFLARE_ACCOUNT_ID=<tu-account-id> CLOUDFLARE_API_TOKEN=<tu-token> node scripts/indexar.mjs
```

El token necesita permisos de Workers AI y Vectorize (Edit). Nunca se guarda en el repo ni se comparte: va solo en las variables de entorno de la terminal.

### Desplegar el Worker

```bash
cd worker
npx wrangler deploy
```

El índice de Vectorize debe existir antes del deploy (`npx wrangler vectorize create perfil-alberto --dimensions=1024 --metric=cosine`, una sola vez). La clave de Gemini vive como secret del Worker (`GEMINI_API_KEY`), nunca en el cliente. Todo corre en los tiers gratuitos de Cloudflare.
