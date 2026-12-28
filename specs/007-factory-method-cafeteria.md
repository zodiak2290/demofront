# Spec 007: Factory Method — Cafetería reutilizando Decorator

## Objetivo
Sección interactiva del patrón Factory Method en Componentes: la bebida base se crea según el método de preparación elegido, sin ifs en el cliente, y encima se reutilizan los decoradores de la cafetería de la spec 003.

## Contexto
Ruta /componentes/factory-method, enlazada desde Componentes con el texto «Factory Method — Cafetería». No se muestra en la landing ni en /home. Demo autocontenida: precios definidos aquí, sin leer ni escribir Firestore. Estilo visual de la landing y de la demo Decorator. Construir con componentes Angular reutilizables lo más que se pueda, reutilizando los ya existentes antes de crear nuevos.

## Requisitos
1. Clase abstracta Cafeteria (Creator) con el factory method abstracto crearBebida(): Bebida y el método plantilla preparar(ingredientes) que crea la base y le aplica los decoradores. Subclases concretas CafeteriaEspresso, CafeteriaAmericano, CafeteriaLatte y CafeteriaFrappe, cada una sobrescribiendo crearBebida(). Nada de ifs/switch por método en el cliente.
2. Bebidas base nuevas Espresso, Americano y Latte implementando la interfaz Bebida de la spec 003; Frappé reutiliza la clase Frappe existente, sin duplicarla.
3. Métodos y precios base: Espresso $35.00, Americano $40.00, Latte $55.00 y Frappé $50.00 MXN. Se elige exactamente un método.
4. Ingredientes: se reutilizan tal cual los decoradores Leche, Chocolate, Caramelo, Crema y Hielo y la constante INGREDIENTES de la demo Decorator, importándolos, sin copiar las clases. Agregar/quitar recalcula descripción y total en vivo en MXN.
5. Resumen en vivo y panel «Qué pasa internamente» reutilizando OpcionCafeteriaComponent y PanelInternoComponent de la demo Decorator: el panel muestra primero la fábrica que crea la base (crearBebida()), luego cada decorador aplicado con su costo acumulado, el precio total y la cadena como código, por ejemplo new Chocolate(new CafeteriaLatte().crearBebida()).
6. Botón Reiniciar: vuelve a Espresso sin ingredientes y actualiza resumen y panel.
7. Enlace «← Volver a la landing» a la ruta /. Responsive en móvil sin desbordamiento, controles accesibles, sin librerías nuevas.
8. Estructura interfaces/, clases/ y constantes/, una clase por archivo. No tocar Firestore: ni colecciones ni reglas.

## Fuera de alcance
- Pagos, guardar pedidos, autenticación, rediseñar landing o /home, modificar el comportamiento de la demo Decorator.

## Criterios de aceptación
- [ ] Cafeteria abstracta con crearBebida() y preparar(); cuatro subclases concretas, sin ifs por método.
- [ ] /componentes/factory-method existe y Componentes enlaza «Factory Method — Cafetería».
- [ ] Espresso $35, Americano $40, Latte $55 y Frappé $50 MXN; cambiar de método cambia la base creada por la fábrica.
- [ ] Decoradores e INGREDIENTES importados de la demo Decorator, sin clases duplicadas; agregar/quitar recalcula exacto.
- [ ] Panel interno con la fábrica, los decoradores, el total y la cadena de código; Reiniciar vuelve a Espresso sin ingredientes.
- [ ] Volver a la landing funciona; no aparece en landing ni en /home; móvil sin desbordamiento.
- [ ] Sin cambios en Firestore; jscpd en cero; PR enumera cada criterio.
