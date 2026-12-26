import { Bebida } from '../interfaces/bebida.interface';
import { Ingrediente } from './ingrediente';

export class Hielo extends Ingrediente {
  constructor(b: Bebida) { super(b, 'Hielo', 4, 'Hielo'); }
}
