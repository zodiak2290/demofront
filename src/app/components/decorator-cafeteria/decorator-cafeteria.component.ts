import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Bebida, Cafe, Frappe, INGREDIENTES, OpcionIngrediente, Capa } from './bebida';

// Componente reutilizable: botón de opción seleccionable.
@Component({
  selector: 'app-opcion-cafeteria',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" class="opcion" [class.activa]="activa"
      [attr.aria-pressed]="activa" (click)="seleccionar.emit()">
      <span>{{ nombre }}</span>
      <strong>{{ precio | number: '1.2-2' }} MXN</strong>
    </button>`,
  styles: [`
    .opcion{display:flex;justify-content:space-between;gap:.75rem;width:100%;padding:.7rem .9rem;
      border:1px solid #cbd5e1;border-radius:.75rem;background:#fff;cursor:pointer;text-align:left}
    .opcion.activa{border-color:#0ea5e9;background:#e0f2fe;font-weight:600}
    .opcion:focus-visible{outline:3px solid #38bdf8;outline-offset:2px}`],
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
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel" aria-label="Qué pasa internamente">
      <h2>Qué pasa internamente</h2>
      <ol>
        <li *ngFor="let capa of capas">
          <code>{{ capa.nombre }}</code>
          <span>{{ capa.descripcion }}</span>
          <strong>{{ capa.costoAcumulado | number: '1.2-2' }} MXN</strong>
        </li>
      </ol>
      <pre><code>{{ cadenaCodigo }}</code></pre>
    </section>`,
  styles: [`
    .panel{background:#0f172a;color:#e2e8f0;border-radius:1rem;padding:1rem;overflow-wrap:anywhere}
    li{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:space-between;margin:.4rem 0}
    pre{white-space:pre-wrap;background:#1e293b;padding:.75rem;border-radius:.5rem}`],
})
export class PanelInternoComponent {
  @Input() capas: Capa[] = [];
  @Input() cadenaCodigo = '';
}

@Component({
  selector: 'app-decorator-cafeteria',
  standalone: true,
  imports: [CommonModule, RouterLink, OpcionCafeteriaComponent, PanelInternoComponent],
  templateUrl: './decorator-cafeteria.component.html',
  styleUrls: ['./decorator-cafeteria.component.css'],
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
  get descripcion() { return this.bebida.descripcion(); }
  get total() { return this.bebida.costo(); }
  get capas() { return this.bebida.capas(); }
  get cadenaCodigo(): string {
    let codigo = this.baseId === 'cafe' ? 'new Cafe()' : 'new Frappe()';
    for (const i of this.activos) codigo = `new ${i.crear(new Cafe()).constructor.name}(${codigo})`;
    return codigo;
  }
  estaActivo(i: OpcionIngrediente) { return this.activos.includes(i); }
  alternar(i: OpcionIngrediente) {
    this.activos = this.estaActivo(i) ? this.activos.filter((a) => a !== i) : [...this.activos, i];
  }
  elegirBase(id: 'cafe' | 'frappe') { this.baseId = id; }
  reiniciar() { this.baseId = 'cafe'; this.activos = []; }
}
