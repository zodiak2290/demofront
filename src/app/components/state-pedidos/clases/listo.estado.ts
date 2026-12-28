import { EstadoBase } from './estado-base';
import { EntregadoEstado } from './entregado.estado';

// Esperando en la barra: solo falta entregarlo.
export class ListoEstado extends EstadoBase {
  constructor() {
    super(
      'listo',
      'Listo',
      'ListoEstado',
      'Tu café está listo en la barra, esperando entrega.',
      { entregar: () => new EntregadoEstado() },
    );
  }
}
