import { Component, inject } from '@angular/core';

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
  OfertaEscalacion,
  TextosChat,
} from './interfaces/chat.interface';
import { MensajeChatComponent } from './mensaje-chat.component';
import { PreguntasSugeridasComponent } from './preguntas-sugeridas.component';

// Spec 006: chat con IA sobre la experiencia de Alberto, en /home.
// La lógica de red va en ChatIaService; aquí solo estado de la vista.
@Component({
  selector: 'app-chat-ia',
  imports: [FormsModule, MensajeChatComponent, PreguntasSugeridasComponent],
  templateUrl: './chat-ia.component.html',
  styleUrls: ['./chat-ia.component.css'],
})
export class ChatIaComponent {
  private chat = inject(ChatIaService);
  private language = inject(LanguageService);

  readonly maxCaracteres = MAX_CARACTERES_PREGUNTA;
  mensajes: MensajeChat[] = [];
  borrador = '';
  cargando = false;
  oferta: (OfertaEscalacion & { pregunta: string }) | null = null;
  visitante = { nombre: '', telefono: '', correo: '' };
  enviandoAviso = false;
  errorOferta = false;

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
      next: ({ respuesta, fuentes, escalado, ofertaEscalacion }) => {
        this.cargando = false;
        this.mensajes = [
          ...this.mensajes,
          { rol: 'asistente', texto: respuesta, fuentes: fuentes ?? [], escalado: !!escalado },
        ];
        // Nada se envía aún: el visitante decide y deja sus datos.
        this.oferta = ofertaEscalacion
          ? { ...ofertaEscalacion, pregunta }
          : null;
        this.errorOferta = false;
        if (ofertaEscalacion?.correoVisitante) {
          this.visitante.correo = ofertaEscalacion.correoVisitante;
        }
      },
      error: (error: unknown) => {
        this.cargando = false;
        this.oferta = null;
        const limite = error instanceof HttpErrorResponse && error.status === 429;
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

  cancelarOferta(): void {
    this.oferta = null;
    this.errorOferta = false;
  }

  confirmarAviso(): void {
    if (!this.oferta || this.enviandoAviso) {
      return;
    }
    const visitante = {
      nombre: this.visitante.nombre.trim(),
      telefono: this.visitante.telefono.trim(),
      correo: this.visitante.correo.trim(),
    };
    const digitos = visitante.telefono.replace(/\D/g, '');
    if (
      visitante.nombre.length < 2 ||
      digitos.length < 7 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitante.correo)
    ) {
      this.errorOferta = true;
      return;
    }
    this.errorOferta = false;
    this.enviandoAviso = true;
    this.chat
      .escalar(this.oferta.pregunta, this.idioma, visitante)
      .subscribe({
        next: ({ respuesta, escalado }) => {
          this.enviandoAviso = false;
          this.oferta = null;
          this.mensajes = [
            ...this.mensajes,
            { rol: 'asistente', texto: respuesta, escalado: !!escalado },
          ];
        },
        error: () => {
          this.enviandoAviso = false;
          this.errorOferta = true;
        },
      });
  }
}
