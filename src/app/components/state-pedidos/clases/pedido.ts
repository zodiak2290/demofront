import { AccionId, EstadoPedido } from '../interfaces/estado-pedido.interface';
import { RecibidoEstado } from './recibido.estado';

// Contexto del patrón: guarda el estado actual y delega en él.
// No pregunta «¿en qué estado estoy?» con ifs; el estado decide.
export class Pedido {
  private estadoActual: EstadoPedido = new RecibidoEstado();
  private transiciones: string[] = [this.lineaInicial()];

  get estado(): EstadoPedido {
    return this.estadoActual;
  }

  get registro(): string[] {
    return this.transiciones;
  }

  ejecutar(accion: AccionId): boolean {
    const siguiente = this.estadoActual.siguiente(accion);
    if (!siguiente) {
      this.transiciones = [
        ...this.transiciones,
        `pedido.ejecutar('${accion}') ✗ ${this.estadoActual.nombreClase} no lo permite`,
      ];
      return false;
    }
    this.transiciones = [
      ...this.transiciones,
      `pedido.ejecutar('${accion}'): ${this.estadoActual.nombreClase} → ${siguiente.nombreClase}`,
    ];
    this.estadoActual = siguiente;
    return true;
  }

  reiniciar(): void {
    this.estadoActual = new RecibidoEstado();
    this.transiciones = [this.lineaInicial()];
  }

  private lineaInicial(): string {
    return 'new Pedido() // estado: RecibidoEstado';
  }
}
