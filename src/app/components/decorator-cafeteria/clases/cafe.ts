import { Bebida, Capa } from '../interfaces/bebida.interface';

export class Cafe implements Bebida {
  readonly nombreClase = 'Cafe';
  descripcion() { return 'Café'; }
  costo() { return 35; }
  capas(): Capa[] { return [{ nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
