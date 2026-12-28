import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MensajeChat } from './interfaces/chat.interface';

// Componente reutilizable: una burbuja del historial del chat.
@Component({
  selector: 'app-mensaje-chat',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="burbuja" [class.mia]="mensaje.rol === 'usuario'"
      [class.error]="mensaje.rol === 'error'">
      <span class="autor">{{ autor }}</span>
      <p>{{ mensaje.texto }}</p>
    </article>`,
  styles: [`
    .burbuja{max-width:85%;padding:.7rem .95rem;border-radius:1rem;background:#f1f5f9;
      color:#0f172a;overflow-wrap:anywhere}
    .burbuja.mia{margin-left:auto;background:#e0f2fe}
    .burbuja.error{background:#fef2f2;color:#991b1b}
    .autor{display:block;font-size:.72rem;font-weight:700;text-transform:uppercase;
      letter-spacing:.08em;color:#64748b;margin-bottom:.2rem}
    p{margin:0;line-height:1.55;white-space:pre-wrap}`],
})
export class MensajeChatComponent {
  @Input({ required: true }) mensaje!: MensajeChat;
  @Input() autor = '';
}
