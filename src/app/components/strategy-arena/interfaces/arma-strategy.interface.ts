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

export interface OpcionArma {
  id: string;
  nombre: string;
  detalle: string;
  crear: () => ArmaStrategy;
}
