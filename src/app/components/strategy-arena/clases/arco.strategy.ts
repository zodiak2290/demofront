import { ArmaStrategy, ResultadoAtaque } from '../interfaces/arma-strategy.interface';

export class ArcoStrategy implements ArmaStrategy {
  readonly nombre = 'Arco';
  readonly nombreClase = 'ArcoStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 12, alcance: 'a distancia', descripcion: 'Flecha precisa desde lejos', animacion: 'distancia' };
  }
}
