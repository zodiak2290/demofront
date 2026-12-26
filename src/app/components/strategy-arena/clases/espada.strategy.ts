import { ArmaStrategy, ResultadoAtaque } from '../interfaces/arma-strategy.interface';

export class EspadaStrategy implements ArmaStrategy {
  readonly nombre = 'Espada';
  readonly nombreClase = 'EspadaStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 18, alcance: 'cercano', descripcion: 'Corte directo a corta distancia', animacion: 'cercano' };
  }
}
