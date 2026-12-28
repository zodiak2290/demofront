import { Bebida } from '../../decorator-cafeteria/interfaces/bebida.interface';
import { Cafeteria } from './cafeteria';
import { Latte } from './latte';

// Fábrica concreta: su factory method crea la base Latte.
export class CafeteriaLatte extends Cafeteria {
  readonly nombreFabrica = 'CafeteriaLatte';
  crearBebida(): Bebida {
    return new Latte();
  }
}
