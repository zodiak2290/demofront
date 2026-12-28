# Spec 007: State — Pedido de cafetería

## Objetivo

Sección interactiva del patrón State en Componentes: un pedido de cafetería que cambia de estado y, según el estado en el que esté, permite unas acciones y bloquea otras, con panel de qué pasa internamente.

## Contexto

Ruta /componentes/state, enlazada desde Componentes con el texto «State — Pedidos». No se muestra en la landing ni en /home. Demo autocontenida sin Firestore. Estilo visual de las demos de patrones (Decorator, Strategy). Construir con componentes Angular reutilizables lo más que se pueda. Esta spec reutiliza el número 007: la demo de Factory Method se descartó por decisión de Alberto (PR #151 cerrado sin mergear) y se pasa a State.

## Requisitos

1. Interfaz EstadoPedido con identidad (id, nombre, nombreClase, descripción), acciones() con las acciones permitidas en ese estado y siguiente(accion) con el estado destino o null si la acción no se permite. Una clase por estado: RecibidoEstado, PreparandoEstado, ListoEstado, EntregadoEstado y CanceladoEstado. Clase Pedido (contexto) que guarda el estado actual, delega en él y registra las transiciones. Nada de ifs por estado en el cliente: cada estado decide qué permite.
2. Flujo del pedido: Recibido → Preparando → Listo → Entregado. Cancelado solo se puede alcanzar desde Recibido; una vez en preparación ya no se puede cancelar. Entregado y Cancelado son estados finales, sin acciones.
3. Acciones: Preparar, Marcar listo, Entregar y Cancelar. Los botones se habilitan o deshabilitan según las acciones que permita el estado actual; intentar una acción no permitida no cambia el estado y queda registrada como rechazada.
4. Línea de estados visible (Recibido, Preparando, Listo, Entregado) marcando el estado actual y los ya completados; si el pedido se cancela, se indica aparte.
5. Panel «Qué pasa internamente»: clase del estado actual, acciones que ese estado permite y registro de transiciones (ej. pedido.ejecutar('preparar'): RecibidoEstado → PreparandoEstado).
6. Botón Reiniciar: pedido nuevo en Recibido y registro limpio.
7. Responsive en móvil sin desbordamiento, controles accesibles.
8. No tocar Firestore: ni colecciones ni reglas.

## Fuera de alcance

- Pagos, guardar pedidos, autenticación, otro patrón en la misma sección, rediseñar landing o /home.

## Criterios de aceptación

- [ ] Interfaz EstadoPedido, cinco clases de estado y Pedido delegando en el estado actual, sin ifs por estado en el cliente.
- [ ] /componentes/state existe y Componentes enlaza «State — Pedidos».
- [ ] El flujo Recibido → Preparando → Listo → Entregado funciona y Cancelar solo se permite desde Recibido.
- [ ] Los botones se habilitan según el estado; una acción no permitida no cambia el estado.
- [ ] Panel interno muestra estado actual, acciones permitidas y transiciones; Reiniciar vuelve a Recibido.
- [ ] No aparece en landing ni en /home; móvil sin desbordamiento.
- [ ] Sin cambios en Firestore; PR enumera cada criterio.
