import { Bebida } from '../../decorator-cafeteria/interfaces/bebida.interface';
import { Cafeteria } from './cafeteria';
import { Americano } from './americano';

// Fábrica concreta: su factory method crea la base Americano.
export class CafeteriaAmericano extends Cafeteria {
  readonly nombreFabrica = 'CafeteriaAmericano';
  crearBebida(): Bebida {
    return new Americano();
  }
}
