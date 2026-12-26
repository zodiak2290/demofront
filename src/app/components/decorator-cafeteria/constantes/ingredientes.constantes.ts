import { OpcionIngrediente } from '../interfaces/bebida.interface';
import { Leche } from '../clases/leche';
import { Chocolate } from '../clases/chocolate';
import { Caramelo } from '../clases/caramelo';
import { Crema } from '../clases/crema';
import { Hielo } from '../clases/hielo';

export const INGREDIENTES: OpcionIngrediente[] = [
  { id: 'leche', nombre: 'Leche', nombreClase: 'Leche', precio: 5, crear: (b) => new Leche(b) },
  { id: 'chocolate', nombre: 'Chocolate', nombreClase: 'Chocolate', precio: 7.5, crear: (b) => new Chocolate(b) },
  { id: 'caramelo', nombre: 'Caramelo', nombreClase: 'Caramelo', precio: 6, crear: (b) => new Caramelo(b) },
  { id: 'crema', nombre: 'Crema', nombreClase: 'Crema', precio: 9, crear: (b) => new Crema(b) },
  { id: 'hielo', nombre: 'Hielo', nombreClase: 'Hielo', precio: 4, crear: (b) => new Hielo(b) },
];
