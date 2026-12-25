// Patrón Strategy: el personaje delega el ataque en el arma activa,
// y el arma se puede intercambiar en tiempo de ejecución sin ifs por arma.
export type TipoAnimacion = 'cercano' | 'distancia' | 'magico';

export interface ResultadoAtaque {
  dano: number;
  alcance: string;
  descripcion: string;
  animacion: TipoAnimacion;
}

export interface ArmaStrategy {
  readonly nombre: string;
  readonly nombreClase: string;
  atacar(): ResultadoAtaque;
}

export class EspadaStrategy implements ArmaStrategy {
  readonly nombre = 'Espada';
  readonly nombreClase = 'EspadaStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 18, alcance: 'cercano', descripcion: 'Corte directo a corta distancia', animacion: 'cercano' };
  }
}

export class ArcoStrategy implements ArmaStrategy {
  readonly nombre = 'Arco';
  readonly nombreClase = 'ArcoStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 12, alcance: 'a distancia', descripcion: 'Flecha precisa desde lejos', animacion: 'distancia' };
  }
}

export class HechizoStrategy implements ArmaStrategy {
  readonly nombre = 'Hechizo';
  readonly nombreClase = 'HechizoStrategy';
  atacar(): ResultadoAtaque {
    return { dano: 15, alcance: 'mágico', descripcion: 'Rayo arcano que ignora la armadura', animacion: 'magico' };
  }
}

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

export interface OpcionArma {
  id: string;
  nombre: string;
  detalle: string;
  crear: () => ArmaStrategy;
}

export const ARMAS: OpcionArma[] = [
  { id: 'espada', nombre: 'Espada', detalle: '18 de daño · cercano', crear: () => new EspadaStrategy() },
  { id: 'arco', nombre: 'Arco', detalle: '12 de daño · a distancia', crear: () => new ArcoStrategy() },
  { id: 'hechizo', nombre: 'Hechizo', detalle: '15 de daño · mágico', crear: () => new HechizoStrategy() },
];

export interface OpcionPersonaje {
  id: string;
  nombre: string;
  armaInicialId: string;
  crear: () => Personaje;
}

export const PERSONAJES: OpcionPersonaje[] = [
  { id: 'caballero', nombre: 'Caballero', armaInicialId: 'espada', crear: () => new Personaje('Caballero', new EspadaStrategy()) },
  { id: 'arquera', nombre: 'Arquera', armaInicialId: 'arco', crear: () => new Personaje('Arquera', new ArcoStrategy()) },
  { id: 'mago', nombre: 'Mago', armaInicialId: 'hechizo', crear: () => new Personaje('Mago', new HechizoStrategy()) },
];
