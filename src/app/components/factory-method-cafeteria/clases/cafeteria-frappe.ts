import { Bebida } from '../../decorator-cafeteria/interfaces/bebida.interface';
import { Cafeteria } from './cafeteria';
import { Frappe } from '../../decorator-cafeteria/clases/frappe';

// Fábrica concreta: su factory method crea la base Frappe.
export class CafeteriaFrappe extends Cafeteria {
  readonly nombreFabrica = 'CafeteriaFrappe';
  crearBebida(): Bebida {
    return new Frappe();
  }
}
