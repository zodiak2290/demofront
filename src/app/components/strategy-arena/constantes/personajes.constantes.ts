import { OpcionPersonaje } from '../interfaces/personaje.interface';
import { Personaje } from '../clases/personaje';
import { EspadaStrategy } from '../clases/espada.strategy';
import { ArcoStrategy } from '../clases/arco.strategy';
import { HechizoStrategy } from '../clases/hechizo.strategy';

export const PERSONAJES: OpcionPersonaje[] = [
  { id: 'caballero', nombre: 'Caballero', armaInicialId: 'espada', crear: () => new Personaje('Caballero', new EspadaStrategy()) },
  { id: 'arquera', nombre: 'Arquera', armaInicialId: 'arco', crear: () => new Personaje('Arquera', new ArcoStrategy()) },
  { id: 'mago', nombre: 'Mago', armaInicialId: 'hechizo', crear: () => new Personaje('Mago', new HechizoStrategy()) },
];
