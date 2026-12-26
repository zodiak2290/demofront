// Patrón Decorator: cada ingrediente envuelve la bebida anterior.
export interface Bebida {
  descripcion(): string;
  costo(): number;
  capas(): Capa[];
}

export interface Capa {
  nombre: string;
  descripcion: string;
  costoAcumulado: number;
}

export interface OpcionIngrediente {
  id: string;
  nombre: string;
  nombreClase: string;
  precio: number;
  crear: (b: Bebida) => Bebida;
}
