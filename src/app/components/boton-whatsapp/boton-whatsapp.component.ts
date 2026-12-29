import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { LanguageService } from 'src/app/services/language/language.service';

// Componente reutilizable: botón flotante de WhatsApp en la landing (ruta /).
// Se apila encima del botón flotante del chat IA (abajo a la derecha) para
// no taparlo: su `bottom` suma la altura de aquel botón más una separación.
@Component({
  selector: 'app-boton-whatsapp',
  standalone: true,
  template: ` <a
    class="boton-whatsapp"
    [href]="enlace"
    target="_blank"
    rel="noopener noreferrer"
    [attr.aria-label]="etiqueta()"
    [title]="etiqueta()"
  >
    <i class="fab fa-whatsapp" aria-hidden="true"></i>
  </a>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .boton-whatsapp {
        position: fixed;
        right: 1.25rem;
        bottom: calc(1.25rem + 52px + 0.75rem + env(safe-area-inset-bottom));
        z-index: 1040;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: #25d366;
        color: #fff;
        font-size: 1.7rem;
        line-height: 1;
        text-decoration: none;
        box-shadow: 0 0.75rem 1.75rem rgba(18, 140, 126, 0.35);
        transition:
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .boton-whatsapp:hover {
        color: #fff;
        text-decoration: none;
        transform: translateY(-2px);
        box-shadow: 0 1rem 2rem rgba(18, 140, 126, 0.42);
      }
      .boton-whatsapp:focus-visible {
        outline: 3px solid #128c7e;
        outline-offset: 3px;
      }
      @media (prefers-reduced-motion: reduce) {
        .boton-whatsapp {
          transition: none;
        }
        .boton-whatsapp:hover {
          transform: none;
        }
      }
      @media (max-width: 640px) {
        .boton-whatsapp {
          right: 1rem;
          bottom: calc(1rem + 48px + 0.75rem + env(safe-area-inset-bottom));
          width: 48px;
          height: 48px;
          font-size: 1.55rem;
        }
      }
    `,
  ],
})
export class BotonWhatsappComponent {
  private readonly language = inject(LanguageService);

  readonly enlace =
    'https://wa.me/529511942111?text=' +
    encodeURIComponent('Hola Alberto, vi tu portafolio y quiero contactarte.');

  readonly etiqueta = computed(() =>
    this.language.lang() === LANGUAGES.ENGLISH
      ? 'Message Alberto on WhatsApp'
      : 'Escríbele a Alberto por WhatsApp',
  );
}
