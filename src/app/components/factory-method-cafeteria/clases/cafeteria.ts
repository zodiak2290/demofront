import { Bebida, OpcionIngrediente } from '../../decorator-cafeteria/interfaces/bebida.interface';

// Patrón Factory Method: Cafeteria define el flujo de preparación y deja
// que cada subclase decida qué bebida crear sobrescribiendo crearBebida().
export abstract class Cafeteria {
  abstract readonly nombreFabrica: string;

  // Factory method: lo implementa cada subclase concreta.
  abstract crearBebida(): Bebida;

  // Método plantilla: crea la base con la fábrica y le aplica, en orden,
  // los decoradores reutilizados de la demo Decorator.
  preparar(ingredientes: OpcionIngrediente[]): Bebida {
    let bebida = this.crearBebida();
    for (const ingrediente of ingredientes) bebida = ingrediente.crear(bebida);
    return bebida;
  }
}
