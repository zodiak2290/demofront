# Spec 003: Decorator — Cafetería interactiva

## Objetivo
Sección interactiva del patrón Decorator en Componentes: armar un café o frappé agregando ingredientes, precio en vivo en MXN y panel de qué pasa internamente.

## Contexto
Ruta /componentes/decorator, enlazada desde Componentes con el texto «Decorator — Cafetería». No se muestra en la landing ni en /home. Demo autocontenida: precios definidos aquí, sin leer ni escribir Firestore. Estilo visual de la landing. Construir con componentes Angular reutilizables lo más que se pueda.

## Requisitos
1. Interfaz Bebida con descripcion(): string y costo(): number. Clases base Cafe y Frappe. Decoradores concretos Leche, Chocolate, Caramelo, Crema y Hielo que envuelven la bebida anterior. Nada de ifs/switch por ingrediente.
2. Bases: Café $35.00 MXN, Frappé $50.00 MXN. Se elige exactamente una.
3. Ingredientes agregables/quitables: leche $5, chocolate $7.50, caramelo $6, crema $9, hielo $4 MXN. Quitar uno reconstruye la cadena sin ese decorador.
4. Resumen en vivo: descripción completa, ingredientes activos y total con dos decimales y MXN, por ejemplo $42.50 MXN.
5. Panel «Qué pasa internamente»: orden real de composición (base y decoradores en el orden elegido), efecto de cada capa en descripción y precio acumulado, y la cadena como código: new Chocolate(new Leche(new Cafe())).
6. Botón Reiniciar: vuelve a café sin ingredientes y actualiza resumen y panel.
7. Responsive en móvil sin desbordamiento, controles accesibles, sin librerías nuevas.
8. No tocar Firestore: ni colecciones ni reglas.

## Fuera de alcance
- Pagos, guardar pedidos, autenticación, otro patrón en la misma sección, rediseñar landing o /home.

## Criterios de aceptación
- [ ] Interfaz Bebida, bases Cafe/Frappe y decoradores concretos en TypeScript, sin ifs por ingrediente.
- [ ] /componentes/decorator existe y Componentes enlaza «Decorator — Cafetería».
- [ ] Café $35 y Frappé $50 MXN; ingredientes con sus precios; agregar/quitar recalcula exacto.
- [ ] Descripción y total en vivo con MXN; panel interno con orden real y cadena de código.
- [ ] Reiniciar vuelve a café sin ingredientes.
- [ ] No aparece en landing ni en /home; móvil sin desbordamiento.
- [ ] Sin cambios en Firestore; PR enumera cada criterio.
