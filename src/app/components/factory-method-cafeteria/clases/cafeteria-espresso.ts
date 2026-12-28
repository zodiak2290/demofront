import { Bebida } from '../../decorator-cafeteria/interfaces/bebida.interface';
import { Cafeteria } from './cafeteria';
import { Espresso } from './espresso';

// Fábrica concreta: su factory method crea la base Espresso.
export class CafeteriaEspresso extends Cafeteria {
  readonly nombreFabrica = 'CafeteriaEspresso';
  crearBebida(): Bebida {
    return new Espresso();
  }
}
