import { ArmaStrategy, ResultadoAtaque } from '../interfaces/arma-strategy.interface';

export class HechizoStrategy implements ArmaStrategy {
  readonly nombre = 'Hechizo';
  readonly nombreClase = 'HechizoStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 15, alcance: 'mágico', descripcion: 'Rayo arcano que ignora la armadura', animacion: 'magico' };
  }
}
