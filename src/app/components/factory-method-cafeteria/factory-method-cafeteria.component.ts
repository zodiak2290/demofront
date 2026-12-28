import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  Bebida,
  Capa,
  OpcionIngrediente,
} from '../decorator-cafeteria/interfaces/bebida.interface';
import { INGREDIENTES } from '../decorator-cafeteria/constantes/ingredientes.constantes';
import {
  OpcionCafeteriaComponent,
  PanelInternoComponent,
} from '../decorator-cafeteria/decorator-cafeteria.component';
import { OpcionMetodo } from './interfaces/cafeteria.interface';
import { METODOS } from './constantes/metodos.constantes';

// Factory Method + Decorator: la fábrica del método elegido crea la bebida
// base y los decoradores existentes se reutilizan sin duplicar clases.
@Component({
  selector: 'app-factory-method-cafeteria',
  standalone: true,
  imports: [CommonModule, RouterLink, OpcionCafeteriaComponent, PanelInternoComponent],
  templateUrl: './factory-method-cafeteria.component.html',
  styleUrls: [
    '../../shared/componente-demo.css',
    '../decorator-cafeteria/decorator-cafeteria.component.css',
    './factory-method-cafeteria.component.css',
  ],
})
export class FactoryMethodCafeteriaComponent {
  readonly metodos = METODOS;
  readonly ingredientes = INGREDIENTES;
  metodo: OpcionMetodo = METODOS[0];
  private idsActivos = new Set<string>();

  get seleccionados(): OpcionIngrediente[] {
    return this.ingredientes.filter((i) => this.idsActivos.has(i.id));
  }
  get bebida(): Bebida {
    return this.metodo.crearFabrica().preparar(this.seleccionados);
  }
  get descripcion() {
    return this.bebida.descripcion();
  }
  get total() {
    return this.bebida.costo();
  }
  get capas(): Capa[] {
    const filaFabrica: Capa = {
      nombre: this.metodo.nombreFabrica,
      descripcion: `crearBebida() crea la base ${this.metodo.nombre}`,
      costoAcumulado: this.metodo.precioBase,
    };
    return [filaFabrica, ...this.bebida.capas()];
  }
  get cadenaCodigo(): string {
    let codigo = `new ${this.metodo.nombreFabrica}().crearBebida()`;
    for (const i of this.seleccionados) codigo = `new ${i.nombreClase}(${codigo})`;
    return codigo;
  }
  estaActivo(i: OpcionIngrediente) {
    return this.idsActivos.has(i.id);
  }
  alternar(i: OpcionIngrediente) {
    const siguiente = new Set(this.idsActivos);
    if (siguiente.has(i.id)) siguiente.delete(i.id);
    else siguiente.add(i.id);
    this.idsActivos = siguiente;
  }
  elegirMetodo(m: OpcionMetodo) {
    this.metodo = m;
  }
  reiniciar() {
    this.metodo = METODOS[0];
    this.idsActivos = new Set<string>();
  }
}
