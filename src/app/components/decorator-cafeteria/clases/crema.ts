import { Bebida } from '../interfaces/bebida.interface';
import { Ingrediente } from './ingrediente';

export class Crema extends Ingrediente {
  constructor(b: Bebida) { super(b, 'Crema', 9, 'Crema'); }
}
