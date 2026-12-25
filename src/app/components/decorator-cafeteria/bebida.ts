// Patrón Decorator: cada ingrediente envuelve la bebida anterior.
export interface Bebida {
  descripcion(): string;
  costo(): number;
  capas(): Capa[];
}
export interface Capa { nombre: string; descripcion: string; costoAcumulado: number; }
export class Cafe implements Bebida {
  readonly nombreClase = 'Cafe';
  descripcion() { return 'Café'; }
  costo() { return 35; }
  capas(): Capa[] { return [{ nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
export class Frappe implements Bebida {
  readonly nombreClase = 'Frappe';
  descripcion() { return 'Frappé'; }
  costo() { return 50; }
  capas(): Capa[] { return [{ nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
abstract class Ingrediente implements Bebida {
  protected constructor(protected bebida: Bebida, private nombre: string, private extra: number, readonly nombreClase: string) {}
  descripcion() { return `${this.bebida.descripcion()} + ${this.nombre}`; }
  costo() { return this.bebida.costo() + this.extra; }
  capas(): Capa[] {
    return [...this.bebida.capas(), { nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }];
  }
}
export class Leche extends Ingrediente { constructor(b: Bebida) { super(b, 'Leche', 5, 'Leche'); } }
export class Chocolate extends Ingrediente { constructor(b: Bebida) { super(b, 'Chocolate', 7.5, 'Chocolate'); } }
export class Caramelo extends Ingrediente { constructor(b: Bebida) { super(b, 'Caramelo', 6, 'Caramelo'); } }
export class Crema extends Ingrediente { constructor(b: Bebida) { super(b, 'Crema', 9, 'Crema'); } }
export class Hielo extends Ingrediente { constructor(b: Bebida) { super(b, 'Hielo', 4, 'Hielo'); } }

export interface OpcionIngrediente {
  id: string; nombre: string; nombreClase: string; precio: number;
  crear: (b: Bebida) => Bebida;
}
export const INGREDIENTES: OpcionIngrediente[] = [
  { id: 'leche', nombre: 'Leche', nombreClase: 'Leche', precio: 5, crear: (b) => new Leche(b) },
  { id: 'chocolate', nombre: 'Chocolate', nombreClase: 'Chocolate', precio: 7.5, crear: (b) => new Chocolate(b) },
  { id: 'caramelo', nombre: 'Caramelo', nombreClase: 'Caramelo', precio: 6, crear: (b) => new Caramelo(b) },
  { id: 'crema', nombre: 'Crema', nombreClase: 'Crema', precio: 9, crear: (b) => new Crema(b) },
  { id: 'hielo', nombre: 'Hielo', nombreClase: 'Hielo', precio: 4, crear: (b) => new Hielo(b) },
];
