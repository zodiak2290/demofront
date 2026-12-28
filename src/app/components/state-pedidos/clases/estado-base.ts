import { ACCIONES } from '../constantes/acciones.constantes';
import {
  AccionId,
  AccionPedido,
  EstadoId,
  EstadoPedido,
} from '../interfaces/estado-pedido.interface';

// Base de los estados: cada subclase declara su identidad y su mapa de
// destinos; las acciones permitidas son las llaves de ese mapa.
export abstract class EstadoBase implements EstadoPedido {
  protected constructor(
    readonly id: EstadoId,
    readonly nombre: string,
    readonly nombreClase: string,
    readonly descripcion: string,
    private readonly destinos: Partial<Record<AccionId, () => EstadoPedido>>,
  ) {}

  acciones(): AccionPedido[] {
    return (Object.keys(this.destinos) as AccionId[]).map(
      (accion) => ACCIONES[accion],
    );
  }

  siguiente(accion: AccionId): EstadoPedido | null {
    const crear = this.destinos[accion];
    return crear ? crear() : null;
  }
}
