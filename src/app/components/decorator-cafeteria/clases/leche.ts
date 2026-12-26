import { Bebida } from '../interfaces/bebida.interface';
import { Ingrediente } from './ingrediente';

export class Leche extends Ingrediente {
  constructor(b: Bebida) { super(b, 'Leche', 5, 'Leche'); }
}
