import { EstadoBase } from './estado-base';

// Estado final: el pedido ya se entregó, no permite acciones.
export class EntregadoEstado extends EstadoBase {
  constructor() {
    super(
      'entregado',
      'Entregado',
      'EntregadoEstado',
      'Pedido entregado. ¡Que lo disfrutes!',
      {},
    );
  }
}
