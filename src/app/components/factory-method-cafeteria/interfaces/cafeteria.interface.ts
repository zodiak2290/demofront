import { Cafeteria } from '../clases/cafeteria';

// Opción de método de preparación: cada una sabe qué fábrica concreta crear,
// así el cliente nunca decide con ifs qué bebida instanciar.
export interface OpcionMetodo {
  id: string;
  nombre: string;
  detalle: string;
  precioBase: number;
  nombreFabrica: string;
  crearFabrica: () => Cafeteria;
}
