import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { LanguageService } from 'src/app/services/language/language.service';

// Componente reutilizable: botón flotante que lleva al chat IA en /home.
// Se monta solo en la landing (ruta /) para que un reclutador lo vea
// sin entrar al panel.
@Component({
  selector: 'app-boton-chat-flotante',
  imports: [RouterModule],
  template: ` <a class="boton-chat" routerLink="/home" [attr.aria-label]="texto()">
    <i class="fas fa-comments" aria-hidden="true"></i>
    <span>{{ texto() }}</span>
  </a>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .boton-chat {
        position: fixed;
        right: 1.25rem;
        bottom: calc(1.25rem + env(safe-area-inset-bottom));
        z-index: 1040;
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        min-height: 52px;
        padding: 0.8rem 1.25rem;
        border-radius: 999px;
        color: #fff;
        text-decoration: none;
        font-size: 1rem;
        font-weight: 700;
        line-height: 1;
        box-sizing: border-box;
        background: linear-gradient(135deg, #6959e8, #3abbd2);
        box-shadow: 0 0.75rem 1.75rem rgba(23, 32, 51, 0.28);
        transition:
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .boton-chat:hover {
        color: #fff;
        text-decoration: none;
        transform: translateY(-2px);
        box-shadow: 0 1rem 2rem rgba(23, 32, 51, 0.32);
      }
      .boton-chat:focus-visible {
        outline: 3px solid #3abbd2;
        outline-offset: 3px;
      }
      @media (max-width: 640px) {
        .boton-chat {
          right: 1rem;
          bottom: calc(1rem + env(safe-area-inset-bottom));
          min-height: 48px;
          padding: 0.7rem 1.05rem;
          font-size: 0.95rem;
          max-width: calc(100vw - 2rem);
        }
      }
    `,
  ],
})
export class BotonChatFlotanteComponent {
  private readonly language = inject(LanguageService);

  readonly texto = computed(() =>
    this.language.lang() === LANGUAGES.ENGLISH ? 'Ask my AI' : 'Pregúntale a mi IA',
  );
}
