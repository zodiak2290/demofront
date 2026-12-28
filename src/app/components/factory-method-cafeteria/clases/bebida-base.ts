import { Bebida, Capa } from '../../decorator-cafeteria/interfaces/bebida.interface';

// Bebida base creada por una fábrica: implementa la misma interfaz Bebida
// de la demo Decorator, por eso los decoradores se le pueden aplicar igual.
export abstract class BebidaBase implements Bebida {
  protected constructor(
    private nombre: string,
    private precio: number,
    readonly nombreClase: string,
  ) {}

  descripcion() {
    return this.nombre;
  }
  costo() {
    return this.precio;
  }
  capas(): Capa[] {
    return [{ nombre: this.nombreClase, descripcion: this.nombre, costoAcumulado: this.precio }];
  }
}
