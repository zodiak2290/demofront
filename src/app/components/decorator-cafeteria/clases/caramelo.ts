import { Bebida } from '../interfaces/bebida.interface';
import { Ingrediente } from './ingrediente';

export class Caramelo extends Ingrediente {
  constructor(b: Bebida) { super(b, 'Caramelo', 6, 'Caramelo'); }
}
