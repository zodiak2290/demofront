import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Pedido } from './clases/pedido';
import {
  LISTA_ACCIONES,
  PASOS_PEDIDO,
  PasoPedido,
} from './constantes/acciones.constantes';
import { AccionPedido } from './interfaces/estado-pedido.interface';

// Componente reutilizable: botón de acción del pedido, habilitado o no
// según lo que permita el estado actual.
@Component({
  selector: 'app-boton-accion-pedido',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="button"
      class="accion"
      [disabled]="!habilitado"
      (click)="ejecutar.emit()"
    >
      <strong>{{ etiqueta }}</strong>
      <span>{{ detalle }}</span>
    </button>
  `,
  styles: [
    `
      .accion {
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
        width: 100%;
        min-height: 56px;
        padding: 0.7rem 1rem;
        font-size: 1rem;
        text-align: left;
        border: 1.5px solid #fde68a;
        border-radius: 0.9rem;
        background: #fffbeb;
        cursor: pointer;
        transition:
          border-color 0.15s ease,
          background 0.15s ease,
          opacity 0.15s ease;
      }
      .accion span {
        font-size: 0.85rem;
        color: #92400e;
      }
      .accion:hover:not(:disabled) {
        border-color: #f59e0b;
        background: #fef3c7;
      }
      .accion:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .accion:focus-visible {
        outline: 3px solid #fbbf24;
        outline-offset: 2px;
      }
    `,
  ],
})
export class BotonAccionPedidoComponent {
  @Input() etiqueta = '';
  @Input() detalle = '';
  @Input() habilitado = false;
  @Output() ejecutar = new EventEmitter<void>();
}

// Componente reutilizable: panel interno con el estado actual, las
// acciones que permite y el registro de transiciones.
@Component({
  selector: 'app-panel-transiciones',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel" aria-label="Qué pasa internamente">
      <h2>Qué pasa internamente</h2>
      <p class="actual">
        Estado actual: <code>{{ estadoClase }}</code>
      </p>
      <p class="permitidas">
        Acciones que permite:
        <strong>{{ accionesPermitidas }}</strong>
      </p>
      <ol>
        <li *ngFor="let linea of registro">
          <code>{{ linea }}</code>
        </li>
      </ol>
    </section>
  `,
  styles: [
    `
      .panel {
        background: #1c1917;
        color: #e7e5e4;
        border-radius: 1.1rem;
        padding: 1.25rem;
        box-shadow: 0 14px 34px rgba(28, 25, 23, 0.28);
        overflow: hidden;
      }
      .panel h2 {
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: #fbbf24;
        margin: 0 0 0.9rem;
      }
      .actual,
      .permitidas {
        margin: 0.25rem 0;
        font-size: 0.95rem;
        overflow-wrap: anywhere;
      }
      .actual code {
        color: #f59e0b;
        font-weight: 700;
      }
      ol {
        list-style: none;
        margin: 0.9rem 0 0;
        padding: 0;
      }
      li {
        padding: 0.45rem 0;
        border-top: 1px solid rgba(214, 211, 209, 0.18);
        font-size: 0.88rem;
        overflow-wrap: anywhere;
        word-break: break-word;
        line-height: 1.45;
      }
      @media (max-width: 640px) {
        .panel {
          padding: 1rem;
        }
        li {
          font-size: 0.82rem;
        }
      }
    `,
  ],
})
export class PanelTransicionesComponent {
  @Input() estadoClase = '';
  @Input() accionesPermitidas = '';
  @Input() registro: string[] = [];
}

@Component({
  selector: 'app-state-pedidos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    BotonAccionPedidoComponent,
    PanelTransicionesComponent,
  ],
  templateUrl: './state-pedidos.component.html',
  styleUrls: [
    '../../shared/componente-demo.css',
    './state-pedidos.component.css',
  ],
})
export class StatePedidosComponent {
  readonly acciones = LISTA_ACCIONES;
  readonly pasos = PASOS_PEDIDO;
  readonly pedido = new Pedido();

  get estado() {
    return this.pedido.estado;
  }

  get registro(): string[] {
    return this.pedido.registro;
  }

  get accionesPermitidas(): string {
    const permitidas = this.estado.acciones();
    return permitidas.length
      ? permitidas.map((accion) => accion.etiqueta).join(', ')
      : 'ninguna (estado final)';
  }

  get cancelado(): boolean {
    return this.estado.id === 'cancelado';
  }

  permitida(accion: AccionPedido): boolean {
    return this.estado.acciones().some((a) => a.id === accion.id);
  }

  esActual(paso: PasoPedido): boolean {
    return paso.id === this.estado.id;
  }

  esCompletado(paso: PasoPedido): boolean {
    const indiceActual = this.pasos.findIndex((p) => p.id === this.estado.id);
    const indicePaso = this.pasos.findIndex((p) => p.id === paso.id);
    return indiceActual >= 0 && indicePaso < indiceActual;
  }

  ejecutar(accion: AccionPedido): void {
    this.pedido.ejecutar(accion.id);
  }

  reiniciar(): void {
    this.pedido.reiniciar();
  }
}
