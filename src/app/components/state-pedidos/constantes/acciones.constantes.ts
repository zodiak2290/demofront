import {
  AccionId,
  AccionPedido,
  EstadoId,
} from '../interfaces/estado-pedido.interface';

export const ACCIONES: Record<AccionId, AccionPedido> = {
  preparar: {
    id: 'preparar',
    etiqueta: 'Preparar',
    detalle: 'La barra empieza a preparar tu café',
  },
  listo: {
    id: 'listo',
    etiqueta: 'Marcar listo',
    detalle: 'El café quedó listo para recoger',
  },
  entregar: {
    id: 'entregar',
    etiqueta: 'Entregar',
    detalle: 'Se entrega el pedido al cliente',
  },
  cancelar: {
    id: 'cancelar',
    etiqueta: 'Cancelar',
    detalle: 'Solo se puede antes de preparar',
  },
};

export const LISTA_ACCIONES: AccionPedido[] = [
  ACCIONES.preparar,
  ACCIONES.listo,
  ACCIONES.entregar,
  ACCIONES.cancelar,
];

export interface PasoPedido {
  id: EstadoId;
  nombre: string;
}

// Línea principal del flujo; Cancelado se muestra aparte.
export const PASOS_PEDIDO: PasoPedido[] = [
  { id: 'recibido', nombre: 'Recibido' },
  { id: 'preparando', nombre: 'Preparando' },
  { id: 'listo', nombre: 'Listo' },
  { id: 'entregado', nombre: 'Entregado' },
];
