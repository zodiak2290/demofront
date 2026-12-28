import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PreguntaChat, RespuestaChat } from '../interfaces/chat.interface';

// Cliente del proxy de chat. La API key vive solo en el servidor:
// este servicio únicamente conoce la URL pública del endpoint.
@Injectable({ providedIn: 'root' })
export class ChatIaService {
  constructor(private http: HttpClient) {}

  preguntar(pregunta: PreguntaChat): Observable<RespuestaChat> {
    return this.http
      .post<RespuestaChat>(environment.chatIaUrl, pregunta)
      .pipe(timeout(30000));
  }
}
