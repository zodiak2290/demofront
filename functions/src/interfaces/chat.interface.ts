export type IdiomaChat = "es" | "en";

export interface PreguntaChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface RespuestaChat {
  respuesta: string;
}

/** Proveedor de modelo encapsulado: cambiar de proveedor no toca el handler. */
export interface ProveedorModelo {
  responder(promptSistema: string, pregunta: string): Promise<string>;
}
