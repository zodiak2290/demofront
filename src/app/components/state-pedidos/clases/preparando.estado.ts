import { EstadoBase } from './estado-base';
import { ListoEstado } from './listo.estado';

// En la barra: ya no se cancela, solo puede quedar listo.
export class PreparandoEstado extends EstadoBase {
  constructor() {
    super(
      'preparando',
      'Preparando',
      'PreparandoEstado',
      'Tu café se está preparando; ya no se puede cancelar.',
      { listo: () => new ListoEstado() },
    );
  }
}
