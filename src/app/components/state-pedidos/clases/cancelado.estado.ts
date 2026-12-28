import { EstadoBase } from './estado-base';

// Estado final: el pedido se canceló antes de prepararse.
export class CanceladoEstado extends EstadoBase {
  constructor() {
    super(
      'cancelado',
      'Cancelado',
      'CanceladoEstado',
      'Pedido cancelado antes de prepararse.',
      {},
    );
  }
}
