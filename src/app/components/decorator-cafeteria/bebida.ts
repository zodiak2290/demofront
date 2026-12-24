// Patrón Decorator: cada ingrediente envuelve la bebida anterior.
export interface Bebida {
  descripcion(): string;
  costo(): number;
  capas(): Capa[];
}
export interface Capa { nombre: string; descripcion: string; costoAcumulado: number; }
export class Cafe implements Bebida {
  descripcion() { return 'Café'; }
  costo() { return 35; }
  capas(): Capa[] { return [{ nombre: 'Cafe', descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
export class Frappe implements Bebida {
  descripcion() { return 'Frappé'; }
  costo() { return 50; }
  capas(): Capa[] { return [{ nombre: 'Frappe', descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
abstract class Ingrediente implements Bebida {
  protected constructor(protected bebida: Bebida, private nombre: string, private extra: number) {}
  descripcion() { return `${this.bebida.descripcion()} + ${this.nombre}`; }
  costo() { return this.bebida.costo() + this.extra; }
  capas(): Capa[] {
    return [...this.bebida.capas(), { nombre: this.constructor.name, descripcion: this.descripcion(), costoAcumulado: this.costo() }];
  }
}
export class Leche extends Ingrediente { constructor(b: Bebida) { super(b, 'Leche', 5); } }
export class Chocolate extends Ingrediente { constructor(b: Bebida) { super(b, 'Chocolate', 7.5); } }
export class Caramelo extends Ingrediente { constructor(b: Bebida) { super(b, 'Caramelo', 6); } }
export class Crema extends Ingrediente { constructor(b: Bebida) { super(b, 'Crema', 9); } }
export class Hielo extends Ingrediente { constructor(b: Bebida) { super(b, 'Hielo', 4); } }

export interface OpcionIngrediente {
  id: string; nombre: string; precio: number;
  crear: (b: Bebida) => Bebida;
}
export const INGREDIENTES: OpcionIngrediente[] = [
  { id: 'leche', nombre: 'Leche', precio: 5, crear: (b) => new Leche(b) },
  { id: 'chocolate', nombre: 'Chocolate', precio: 7.5, crear: (b) => new Chocolate(b) },
  { id: 'caramelo', nombre: 'Caramelo', precio: 6, crear: (b) => new Caramelo(b) },
  { id: 'crema', nombre: 'Crema', precio: 9, crear: (b) => new Crema(b) },
  { id: 'hielo', nombre: 'Hielo', precio: 4, crear: (b) => new Hielo(b) },
];
