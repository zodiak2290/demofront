import { Bebida, Capa } from '../interfaces/bebida.interface';

// Decorador base: envuelve una Bebida y le suma nombre y costo extra.
export abstract class Ingrediente implements Bebida {
  protected constructor(
    protected bebida: Bebida,
    private nombre: string,
    private extra: number,
    readonly nombreClase: string,
  ) {}

  descripcion() { return `${this.bebida.descripcion()} + ${this.nombre}`; }
  costo() { return this.bebida.costo() + this.extra; }
  capas(): Capa[] {
    return [...this.bebida.capas(), { nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }];
  }
}
