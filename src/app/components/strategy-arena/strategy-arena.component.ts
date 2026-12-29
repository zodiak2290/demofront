import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

import { RouterLink } from '@angular/router';
import { OpcionArma, ResultadoAtaque } from './interfaces/arma-strategy.interface';
import { OpcionPersonaje } from './interfaces/personaje.interface';
import { Personaje } from './clases/personaje';
import { ARMAS } from './constantes/armas.constantes';
import { PERSONAJES } from './constantes/personajes.constantes';

// Componente reutilizable: botón de opción con detalle.
@Component({
  selector: 'app-opcion-strategy',
  imports: [],
  template: ` <button
    type="button"
    class="opcion"
    [class.activa]="activa"
    [attr.aria-pressed]="activa"
    (click)="seleccionar.emit()"
  >
    <span class="nombre">{{ nombre }}</span>
    <span class="detalle">{{ detalle }}</span>
  </button>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .opcion {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.15rem;
        width: 100%;
        min-height: 56px;
        padding: 0.75rem 1rem;
        border: 1.5px solid #e2e8f0;
        border-radius: 0.9rem;
        background: #f8fafc;
        cursor: pointer;
        text-align: left;
        font-family: inherit;
        transition:
          border-color 0.15s ease,
          background 0.15s ease,
          box-shadow 0.15s ease;
      }
      .opcion:hover {
        border-color: #c4b5fd;
        background: #f5f3ff;
      }
      .opcion.activa {
        border-color: #7c3aed;
        background: #ede9fe;
        box-shadow: 0 4px 14px rgba(124, 58, 237, 0.18);
      }
      .opcion:focus-visible {
        outline: 3px solid #a78bfa;
        outline-offset: 2px;
      }
      .nombre {
        font-size: 1rem;
        font-weight: 700;
        color: #0f172a;
      }
      .detalle {
        font-size: 0.85rem;
        color: #64748b;
      }
    `,
  ],
})
export class OpcionStrategyComponent {
  @Input() nombre = '';
  @Input() detalle = '';
  @Input() activa = false;
  @Output() seleccionar = new EventEmitter<void>();
}

// Componente reutilizable: barra de vida del objetivo.
@Component({
  selector: 'app-barra-vida',
  imports: [],
  template: ` <div
      class="barra"
      role="progressbar"
      [attr.aria-valuenow]="vida"
      aria-valuemin="0"
      [attr.aria-valuemax]="maxima"
      aria-label="Vida del objetivo"
    >
      <div class="relleno" [class.baja]="porcentaje <= 30" [style.width.%]="porcentaje"></div>
    </div>
    <p class="texto">{{ vida }} / {{ maxima }} HP</p>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .barra {
        height: 18px;
        border-radius: 999px;
        background: #e2e8f0;
        overflow: hidden;
      }
      .relleno {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #22c55e, #16a34a);
        transition: width 0.45s ease;
      }
      .relleno.baja {
        background: linear-gradient(90deg, #f97316, #dc2626);
      }
      .texto {
        margin: 0.4rem 0 0;
        font-weight: 700;
        color: #334155;
        font-size: 0.95rem;
      }
    `,
  ],
})
export class BarraVidaComponent {
  @Input() vida = 100;
  @Input() maxima = 100;
  get porcentaje() {
    return Math.max(0, Math.min(100, (this.vida / this.maxima) * 100));
  }
}

// Componente reutilizable: registro de eventos del patrón.
@Component({
  selector: 'app-panel-registro',
  imports: [],
  template: ` <section class="panel" aria-label="Qué pasa internamente">
    <h2>Qué pasa internamente</h2>
    @if (eventos.length === 0) {
      <p class="vacio">Cambia de arma o ataca para ver el registro.</p>
    }
    <ol>
      @for (evento of eventos; track evento) {
        <li>
          <code>{{ evento }}</code>
        </li>
      }
    </ol>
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
        color: #c4b5fd;
        margin: 0 0 0.9rem;
      }
      .vacio {
        color: #94a3b8;
        margin: 0;
        font-size: 0.95rem;
      }
      ol {
        list-style: none;
        margin: 0;
        padding: 0;
        max-height: 260px;
        overflow-y: auto;
      }
      li {
        padding: 0.5rem 0;
        border-bottom: 1px solid rgba(148, 163, 184, 0.22);
        min-width: 0;
      }
      li code {
        color: #a5b4fc;
        font-size: 0.88rem;
        overflow-wrap: anywhere;
        word-break: break-word;
        line-height: 1.5;
      }
      @media (max-width: 640px) {
        .panel {
          padding: 1rem;
        }
        li code {
          font-size: 0.82rem;
        }
      }
    `,
  ],
})
export class PanelRegistroComponent {
  @Input() eventos: string[] = [];
}

@Component({
  selector: 'app-strategy-arena',
  imports: [RouterLink, OpcionStrategyComponent, BarraVidaComponent, PanelRegistroComponent],
  templateUrl: './strategy-arena.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['../../shared/componente-demo.css', './strategy-arena.component.css'],
})
export class StrategyArenaComponent {
  readonly personajes = PERSONAJES;
  readonly armas = ARMAS;
  readonly vidaMaxima = 100;

  personajeId = 'caballero';
  armaId = 'espada';
  private personaje: Personaje = PERSONAJES[0].crear();
  vida = this.vidaMaxima;
  eventos: string[] = [];
  ultimoAtaque: (ResultadoAtaque & { id: number }) | null = null;
  private contadorAtaques = 0;

  get nombrePersonaje() {
    return this.personaje.nombre;
  }
  get nombreArma() {
    return this.personaje.armaActual.nombre;
  }
  get derrotado() {
    return this.vida <= 0;
  }
  get ataquesParaAnimar() {
    return this.ultimoAtaque ? [this.ultimoAtaque] : [];
  }
  trackAtaque(_: number, ataque: { id: number }) {
    return ataque.id;
  }

  elegirPersonaje(opcion: OpcionPersonaje) {
    this.personajeId = opcion.id;
    this.personaje = opcion.crear();
    this.armaId = opcion.armaInicialId;
    this.registrar(
      `personaje = new Personaje('${opcion.nombre}', new ${this.personaje.armaActual.nombreClase}())`,
    );
  }

  // Cambia la estrategia en tiempo de ejecución, sin recrear el personaje.
  cambiarArma(opcion: OpcionArma) {
    if (opcion.id === this.armaId) return;
    this.armaId = opcion.id;
    const estrategia = opcion.crear();
    this.personaje.setArma(estrategia);
    this.registrar(`personaje.setArma(new ${estrategia.nombreClase}())`);
  }

  atacar() {
    if (this.derrotado) return;
    const resultado = this.personaje.atacar();
    this.vida = Math.max(0, this.vida - resultado.dano);
    this.ultimoAtaque = { ...resultado, id: ++this.contadorAtaques };
    this.registrar(
      `personaje.atacar() → ${this.personaje.armaActual.nombreClase}.atacar() → ${resultado.dano} de daño (${resultado.alcance})`,
    );
    if (this.derrotado) this.registrar('Objetivo derrotado. Pulsa Reiniciar para otra partida.');
  }

  reiniciar() {
    this.vida = this.vidaMaxima;
    this.eventos = [];
    this.ultimoAtaque = null;
  }

  private registrar(evento: string) {
    this.eventos = [...this.eventos, evento];
  }
}
