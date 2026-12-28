import { ArmaStrategy, ResultadoAtaque } from '../interfaces/arma-strategy.interface';

// Contexto del patrón: guarda la estrategia activa y delega en ella.
export class Personaje {
  constructor(readonly nombre: string, private arma: ArmaStrategy) {}

  setArma(estrategia: ArmaStrategy): void {
    this.arma = estrategia;
  }

  atacar(): ResultadoAtaque {
    return this.arma.atacar();
  }

  get armaActual(): ArmaStrategy {
    return this.arma;
  }
}
