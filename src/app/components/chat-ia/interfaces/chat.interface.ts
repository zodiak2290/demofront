export type IdiomaChat = 'es' | 'en';

export type RolMensaje = 'usuario' | 'asistente' | 'error';

export interface FuenteChat {
  documento: string;
  seccion: string;
  url?: string;
}

export interface MensajeChat {
  rol: RolMensaje;
  texto: string;
  fuentes?: FuenteChat[];
}

export interface PreguntaChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface RespuestaChat {
  respuesta: string;
  fuentes?: FuenteChat[];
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
  fuentes: string;
  comoFuncionaTitulo: string;
  comoFunciona: string;
}
