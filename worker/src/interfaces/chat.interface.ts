export type IdiomaChat = "es" | "en";

export interface PeticionChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface RespuestaChat {
  respuesta: string;
}

/** Variables y secretos que Cloudflare inyecta al Worker. */
export interface EntornoWorker {
  /** Secreto: `wrangler secret put GEMINI_API_KEY`. Nunca en el repo. */
  GEMINI_API_KEY: string;
  /** Variable opcional de wrangler.toml. */
  GEMINI_MODEL?: string;
}

export interface ProveedorModelo {
  responder(promptSistema: string, pregunta: string): Promise<string>;
}
