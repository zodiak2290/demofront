import { Bebida, Capa } from '../interfaces/bebida.interface';

export class Frappe implements Bebida {
  readonly nombreClase = 'Frappe';
  descripcion() { return 'Frappé'; }
  costo() { return 50; }
  capas(): Capa[] { return [{ nombre: this.nombreClase, descripcion: this.descripcion(), costoAcumulado: this.costo() }]; }
}
