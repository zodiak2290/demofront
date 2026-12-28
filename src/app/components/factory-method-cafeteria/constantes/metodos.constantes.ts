import { OpcionMetodo } from '../interfaces/cafeteria.interface';
import { CafeteriaEspresso } from '../clases/cafeteria-espresso';
import { CafeteriaAmericano } from '../clases/cafeteria-americano';
import { CafeteriaLatte } from '../clases/cafeteria-latte';
import { CafeteriaFrappe } from '../clases/cafeteria-frappe';

export const METODOS: OpcionMetodo[] = [
  {
    id: 'espresso',
    nombre: 'Espresso',
    detalle: 'Extracción corta e intensa',
    precioBase: 35,
    nombreFabrica: 'CafeteriaEspresso',
    crearFabrica: () => new CafeteriaEspresso(),
  },
  {
    id: 'americano',
    nombre: 'Americano',
    detalle: 'Espresso con agua caliente',
    precioBase: 40,
    nombreFabrica: 'CafeteriaAmericano',
    crearFabrica: () => new CafeteriaAmericano(),
  },
  {
    id: 'latte',
    nombre: 'Latte',
    detalle: 'Espresso con leche vaporizada',
    precioBase: 55,
    nombreFabrica: 'CafeteriaLatte',
    crearFabrica: () => new CafeteriaLatte(),
  },
  {
    id: 'frappe',
    nombre: 'Frappé',
    detalle: 'Bebida fría licuada',
    precioBase: 50,
    nombreFabrica: 'CafeteriaFrappe',
    crearFabrica: () => new CafeteriaFrappe(),
  },
];
