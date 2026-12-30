export type IdiomaChat = "es" | "en";

export interface PeticionChat {
  pregunta: string;
  idioma: IdiomaChat;
}

export interface FuenteChat {
  documento: string;
  seccion: string;
  url?: string;
}

export interface RespuestaChat {
  respuesta: string;
  fuentes: FuenteChat[];
}

/** Fragmento recuperado de Vectorize con su metadato de fuente. */
export interface FragmentoRecuperado extends FuenteChat {
  texto: string;
  similitud: number;
}

/** Binding de Workers AI (embeddings), declarado en wrangler.toml. */
export interface BindingAi {
  run(
    modelo: string,
    entrada: { text: string[] },
  ): Promise<{ data: number[][] }>;
}

/** Binding de Vectorize, declarado en wrangler.toml. */
export interface BindingVectorize {
  query(
    vector: number[],
    opciones: { topK: number; returnMetadata: "all" },
  ): Promise<{
    matches: Array<{
      id: string;
      score: number;
      metadata?: Record<string, unknown>;
    }>;
  }>;
}

/** Variables, secretos y bindings que Cloudflare inyecta al Worker. */
export interface EntornoWorker {
  /** Secreto: `wrangler secret put GEMINI_API_KEY`. Nunca en el repo. */
  GEMINI_API_KEY: string;
  /** Variable opcional de wrangler.toml. */
  GEMINI_MODEL?: string;
  AI: BindingAi;
  VECTORIZE: BindingVectorize;
}

export interface ProveedorModelo {
  responder(promptSistema: string, pregunta: string): Promise<string>;
}

export interface BuscadorFragmentos {
  buscar(pregunta: string): Promise<FragmentoRecuperado[]>;
}
