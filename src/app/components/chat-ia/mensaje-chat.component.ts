import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

import { MensajeChat } from './interfaces/chat.interface';

// Componente reutilizable: una burbuja del historial del chat.
@Component({
  selector: 'app-mensaje-chat',
  imports: [],
  template: ` <article
    class="burbuja"
    [class.mia]="mensaje.rol === 'usuario'"
    [class.error]="mensaje.rol === 'error'"
  >
    <span class="autor">{{ autor }}</span>
    <p>{{ mensaje.texto }}</p>
  </article>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .burbuja {
        max-width: 85%;
        padding: 0.7rem 0.95rem;
        border-radius: 1rem;
        background: #f1f5f9;
        color: #0f172a;
        overflow-wrap: anywhere;
      }
      .burbuja.mia {
        margin-left: auto;
        background: #e0f2fe;
      }
      .burbuja.error {
        background: #fef2f2;
        color: #991b1b;
      }
      .autor {
        display: block;
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #64748b;
        margin-bottom: 0.2rem;
      }
      p {
        margin: 0;
        line-height: 1.55;
        white-space: pre-wrap;
      }
    `,
  ],
})
export class MensajeChatComponent {
  @Input({ required: true }) mensaje!: MensajeChat;
  @Input() autor = '';
}
