// Patrón State: cada estado del pedido es una clase que decide qué
// acciones permite y a qué estado lleva cada una, sin ifs en el cliente.
export type AccionId = 'preparar' | 'listo' | 'entregar' | 'cancelar';

export type EstadoId =
  'recibido' | 'preparando' | 'listo' | 'entregado' | 'cancelado';

export interface AccionPedido {
  id: AccionId;
  etiqueta: string;
  detalle: string;
}

export interface EstadoPedido {
  readonly id: EstadoId;
  readonly nombre: string;
  readonly nombreClase: string;
  readonly descripcion: string;
  acciones(): AccionPedido[];
  siguiente(accion: AccionId): EstadoPedido | null;
}
