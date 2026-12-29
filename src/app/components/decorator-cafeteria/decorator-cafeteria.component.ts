import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Bebida, Capa, OpcionIngrediente } from './interfaces/bebida.interface';
import { Cafe } from './clases/cafe';
import { Frappe } from './clases/frappe';
import { INGREDIENTES } from './constantes/ingredientes.constantes';

// Componente reutilizable: botón de opción seleccionable.
@Component({
  selector: 'app-opcion-cafeteria',
  imports: [CommonModule],
  template: ` <button
    type="button"
    class="opcion"
    [class.activa]="activa"
    [attr.aria-pressed]="activa"
    (click)="seleccionar.emit()"
  >
    <span>{{ nombre }}</span>
    <strong>{{ precio | number: '1.2-2' }} MXN</strong>
  </button>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .opcion {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.75rem;
        width: 100%;
        min-height: 52px;
        padding: 0.8rem 1rem;
        font-size: 1rem;
        border: 1.5px solid #e2e8f0;
        border-radius: 0.9rem;
        background: #f8fafc;
        cursor: pointer;
        text-align: left;
        transition:
          border-color 0.15s ease,
          background 0.15s ease,
          box-shadow 0.15s ease;
      }
      .opcion:hover {
        border-color: #7dd3fc;
        background: #f0f9ff;
      }
      .opcion.activa {
        border-color: #0ea5e9;
        background: #e0f2fe;
        font-weight: 700;
        box-shadow: 0 4px 14px rgba(14, 165, 233, 0.18);
      }
      .opcion:focus-visible {
        outline: 3px solid #38bdf8;
        outline-offset: 2px;
      }
      .opcion strong {
        white-space: nowrap;
        color: #0369a1;
      }
    `,
  ],
})
export class OpcionCafeteriaComponent {
  @Input() nombre = '';
  @Input() precio = 0;
  @Input() activa = false;
  @Output() seleccionar = new EventEmitter<void>();
}

// Componente reutilizable: panel interno del patrón.
@Component({
  selector: 'app-panel-interno',
  imports: [CommonModule],
  template: ` <section class="panel" aria-label="Qué pasa internamente">
    <h2>Qué pasa internamente</h2>
    <ol>
      @for (capa of capas; track capa) {
        <li>
          <code>{{ capa.nombre }}</code>
          <span>{{ capa.descripcion }}</span>
          <strong>{{ capa.costoAcumulado | number: '1.2-2' }} MXN</strong>
        </li>
      }
    </ol>
    <pre><code>{{ cadenaCodigo }}</code></pre>
  </section>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .panel {
        background: #0f172a;
        color: #e2e8f0;
        border-radius: 1.1rem;
        padding: 1.25rem;
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.22);
        overflow: hidden;
      }
      .panel h2 {
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: #7dd3fc;
        margin: 0 0 0.9rem;
      }
      ol {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        gap: 0.4rem 0.75rem;
        align-items: baseline;
        padding: 0.55rem 0;
        border-bottom: 1px solid rgba(148, 163, 184, 0.22);
        font-size: 0.95rem;
        min-width: 0;
      }
      li code {
        color: #38bdf8;
        font-weight: 700;
        white-space: nowrap;
      }
      li span {
        min-width: 0;
        overflow-wrap: anywhere;
        word-break: break-word;
        line-height: 1.45;
      }
      li strong {
        white-space: nowrap;
        text-align: right;
      }
      pre {
        overflow-x: auto;
        background: #1e293b;
        padding: 0.85rem 1rem;
        border-radius: 0.75rem;
        margin: 1rem 0 0;
        font-size: 0.9rem;
        line-height: 1.5;
      }
      @media (max-width: 640px) {
        .panel {
          padding: 1rem;
        }
        li {
          font-size: 0.9rem;
          grid-template-columns: auto minmax(0, 1fr) auto;
          gap: 0.35rem 0.55rem;
        }
        pre {
          font-size: 0.82rem;
        }
      }
    `,
  ],
})
export class PanelInternoComponent {
  @Input() capas: Capa[] = [];
  @Input() cadenaCodigo = '';
}

@Component({
  selector: 'app-decorator-cafeteria',
  imports: [CommonModule, RouterLink, OpcionCafeteriaComponent, PanelInternoComponent],
  templateUrl: './decorator-cafeteria.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['../../shared/componente-demo.css', './decorator-cafeteria.component.css'],
})
export class DecoratorCafeteriaComponent {
  readonly ingredientes = INGREDIENTES;
  baseId: 'cafe' | 'frappe' = 'cafe';
  private activos: OpcionIngrediente[] = [];

  get bebida(): Bebida {
    let bebida: Bebida = this.baseId === 'cafe' ? new Cafe() : new Frappe();
    for (const ingrediente of this.activos) bebida = ingrediente.crear(bebida);
    return bebida;
  }
  get descripcion() {
    return this.bebida.descripcion();
  }
  get total() {
    return this.bebida.costo();
  }
  get capas() {
    return this.bebida.capas();
  }
  get cadenaCodigo(): string {
    let codigo = this.baseId === 'cafe' ? 'new Cafe()' : 'new Frappe()';
    for (const i of this.activos) codigo = `new ${i.nombreClase}(${codigo})`;
    return codigo;
  }
  estaActivo(i: OpcionIngrediente) {
    return this.activos.includes(i);
  }
  alternar(i: OpcionIngrediente) {
    this.activos = this.estaActivo(i) ? this.activos.filter((a) => a !== i) : [...this.activos, i];
  }
  elegirBase(id: 'cafe' | 'frappe') {
    this.baseId = id;
  }
  reiniciar() {
    this.baseId = 'cafe';
    this.activos = [];
  }
}
