import { EstadoBase } from './estado-base';
import { PreparandoEstado } from './preparando.estado';
import { CanceladoEstado } from './cancelado.estado';

// Recién tomado: se puede preparar o cancelar, nada más.
export class RecibidoEstado extends EstadoBase {
  constructor() {
    super(
      'recibido',
      'Recibido',
      'RecibidoEstado',
      'Tomamos tu pedido; todavía se puede cancelar.',
      {
        preparar: () => new PreparandoEstado(),
        cancelar: () => new CanceladoEstado(),
      },
    );
  }
}
