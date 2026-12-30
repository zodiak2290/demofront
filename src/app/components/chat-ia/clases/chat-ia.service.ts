import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { environment } from 'src/environments/environment';
import {
  IdiomaChat,
  PreguntaChat,
  RespuestaChat,
  VisitanteEscalacion,
} from '../interfaces/chat.interface';

// Cliente del proxy de chat. La API key vive solo en el servidor:
// este servicio únicamente conoce la URL pública del endpoint.
@Injectable({ providedIn: 'root' })
export class ChatIaService {
  private http = inject(HttpClient);

  preguntar(pregunta: PreguntaChat): Observable<RespuestaChat> {
    return this.http.post<RespuestaChat>(environment.chatIaUrl, pregunta).pipe(timeout(30000));
  }

  /** Solo tras la confirmación explícita del visitante en la UI. */
  escalar(
    pregunta: string,
    idioma: IdiomaChat,
    visitante: VisitanteEscalacion,
  ): Observable<RespuestaChat> {
    return this.http
      .post<RespuestaChat>(environment.chatIaUrl, {
        accion: 'escalar',
        confirmado: true,
        pregunta,
        idioma,
        visitante,
      })
      .pipe(timeout(30000));
  }
}
