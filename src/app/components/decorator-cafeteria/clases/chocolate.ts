import { Bebida } from '../interfaces/bebida.interface';
import { Ingrediente } from './ingrediente';

export class Chocolate extends Ingrediente {
  constructor(b: Bebida) { super(b, 'Chocolate', 7.5, 'Chocolate'); }
}
