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
  /** Spec 022: true solo si el correo de escalación se envió. */
  escalado?: boolean;
}

export interface PreguntaChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface OfertaEscalacion {
  motivo: string;
  correoVisitante?: string;
}

export interface VisitanteEscalacion {
  nombre: string;
  telefono: string;
  correo: string;
}

export interface RespuestaChat {
  respuesta: string;
  fuentes?: FuenteChat[];
  escalado?: boolean;
  ofertaEscalacion?: OfertaEscalacion;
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
  avisoEscalado: string;
  ofertaTitulo: string;
  ofertaNombre: string;
  ofertaTelefono: string;
  ofertaCorreo: string;
  ofertaEnviar: string;
  ofertaCancelar: string;
  ofertaError: string;
  comoFuncionaTitulo: string;
  comoFunciona: string;
}
