import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

// Componente reutilizable: botones de preguntas sugeridas.
@Component({
  selector: 'app-preguntas-sugeridas',
  imports: [],
  template: ` <div class="chips" role="group" [attr.aria-label]="etiqueta">
    @for (pregunta of preguntas; track pregunta) {
      <button type="button" [disabled]="deshabilitado" (click)="elegir.emit(pregunta)">
        {{ pregunta }}
      </button>
    }
  </div>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      button {
        min-height: 44px;
        padding: 0.55rem 0.9rem;
        border: 1.5px solid #bae6fd;
        border-radius: 999px;
        background: #f0f9ff;
        color: #0369a1;
        font-size: 0.95rem;
        cursor: pointer;
        transition:
          border-color 0.15s ease,
          background 0.15s ease;
      }
      button:hover:not(:disabled) {
        border-color: #38bdf8;
        background: #e0f2fe;
      }
      button:disabled {
        opacity: 0.55;
        cursor: default;
      }
      button:focus-visible {
        outline: 3px solid #38bdf8;
        outline-offset: 2px;
      }
    `,
  ],
})
export class PreguntasSugeridasComponent {
  @Input() preguntas: string[] = [];
  @Input() etiqueta = '';
  @Input() deshabilitado = false;
  @Output() elegir = new EventEmitter<string>();
}
