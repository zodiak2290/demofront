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

export type MotivoEscalacion =
  | "intencion_contacto"
  | "datos_contacto"
  | "tema_clave_sin_respuesta";

/** Datos que el visitante confirma antes de enviar el aviso. */
export interface VisitanteEscalacion {
  nombre: string;
  telefono: string;
  correo: string;
}

export interface OfertaEscalacion {
  motivo: MotivoEscalacion;
  /** Correo detectado en el mensaje, para precargar el formulario. */
  correoVisitante?: string;
}

export interface RespuestaChat {
  respuesta: string;
  fuentes: FuenteChat[];
  /** Spec 022: true solo si el correo de escalación se envió de verdad. */
  escalado: boolean;
  /** Presente solo en los tres casos específicos: la UI ofrece enviar
   * el aviso y nada se manda sin confirmación del visitante. */
  ofertaEscalacion?: OfertaEscalacion;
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
  /** Secreto spec 022: `wrangler secret put RESEND_API_KEY`. */
  RESEND_API_KEY?: string;
  /** Variables de wrangler.toml para la escalación (spec 022). */
  ESCALACION_DESTINO?: string;
  ESCALACION_REMITENTE?: string;
  AI: BindingAi;
  VECTORIZE: BindingVectorize;
}

export interface ProveedorModelo {
  responder(promptSistema: string, pregunta: string): Promise<string>;
}

export interface BuscadorFragmentos {
  buscar(pregunta: string): Promise<FragmentoRecuperado[]>;
}
