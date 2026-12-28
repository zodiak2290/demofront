import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { LanguageService } from 'src/app/services/language/language.service';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { ChatIaService } from './clases/chat-ia.service';
import {
  MAX_CARACTERES_PREGUNTA,
  PREGUNTAS_SUGERIDAS,
  TEXTOS_CHAT,
} from './constantes/chat.constantes';
import {
  IdiomaChat,
  MensajeChat,
  TextosChat,
} from './interfaces/chat.interface';
import { MensajeChatComponent } from './mensaje-chat.component';
import { PreguntasSugeridasComponent } from './preguntas-sugeridas.component';

// Spec 006: chat con IA sobre la experiencia de Alberto, en /home.
// La lógica de red va en ChatIaService; aquí solo estado de la vista.
@Component({
  selector: 'app-chat-ia',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MensajeChatComponent,
    PreguntasSugeridasComponent,
  ],
  templateUrl: './chat-ia.component.html',
  styleUrls: ['./chat-ia.component.css'],
})
export class ChatIaComponent {
  readonly maxCaracteres = MAX_CARACTERES_PREGUNTA;
  mensajes: MensajeChat[] = [];
  borrador = '';
  cargando = false;

  constructor(
    private chat: ChatIaService,
    private language: LanguageService,
  ) {}

  get idioma(): IdiomaChat {
    return this.language.lang() === LANGUAGES.ENGLISH ? 'en' : 'es';
  }

  get textos(): TextosChat {
    return TEXTOS_CHAT[this.idioma];
  }

  get sugeridas(): string[] {
    return PREGUNTAS_SUGERIDAS[this.idioma];
  }

  autorDe(mensaje: MensajeChat): string {
    return mensaje.rol === 'usuario' ? this.textos.tu : this.textos.asistente;
  }

  enviar(texto: string = this.borrador): void {
    const pregunta = texto.trim().slice(0, MAX_CARACTERES_PREGUNTA);
    if (!pregunta || this.cargando) {
      return;
    }
    this.mensajes = [...this.mensajes, { rol: 'usuario', texto: pregunta }];
    this.borrador = '';
    this.cargando = true;
    this.chat.preguntar({ pregunta, idioma: this.idioma }).subscribe({
      next: ({ respuesta }) => {
        this.cargando = false;
        this.mensajes = [
          ...this.mensajes,
          { rol: 'asistente', texto: respuesta },
        ];
      },
      error: (error: unknown) => {
        this.cargando = false;
        const limite =
          error instanceof HttpErrorResponse && error.status === 429;
        this.mensajes = [
          ...this.mensajes,
          {
            rol: 'error',
            texto: limite ? this.textos.errorLimite : this.textos.errorGenerico,
          },
        ];
      },
    });
  }
}
