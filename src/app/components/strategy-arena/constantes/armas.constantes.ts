import { OpcionArma } from '../interfaces/arma-strategy.interface';
import { EspadaStrategy } from '../clases/espada.strategy';
import { ArcoStrategy } from '../clases/arco.strategy';
import { HechizoStrategy } from '../clases/hechizo.strategy';

export const ARMAS: OpcionArma[] = [
  { id: 'espada', nombre: 'Espada', detalle: '18 de daño · cercano', crear: () => new EspadaStrategy() },
  { id: 'arco', nombre: 'Arco', detalle: '12 de daño · a distancia', crear: () => new ArcoStrategy() },
  { id: 'hechizo', nombre: 'Hechizo', detalle: '15 de daño · mágico', crear: () => new HechizoStrategy() },
];
