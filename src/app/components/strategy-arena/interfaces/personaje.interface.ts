import { Personaje } from '../clases/personaje';

export interface OpcionPersonaje {
  id: string;
  nombre: string;
  armaInicialId: string;
  crear: () => Personaje;
}
