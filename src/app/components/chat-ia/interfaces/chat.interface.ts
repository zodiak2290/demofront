export type IdiomaChat = 'es' | 'en';

export type RolMensaje = 'usuario' | 'asistente' | 'error';

export interface MensajeChat {
  rol: RolMensaje;
  texto: string;
}

export interface PreguntaChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface RespuestaChat {
  respuesta: string;
}

export interface TextosChat {
  titulo: string;
  intro: string;
  aviso: string;
  placeholder: string;
  enviar: string;
  cargando: string;
  errorGenerico: string;
  errorLimite: string;
  etiquetaPreguntas: string;
  etiquetaHistorial: string;
  tu: string;
  asistente: string;
}
