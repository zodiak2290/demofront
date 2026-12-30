import {
  BindingAi,
  BindingVectorize,
  BuscadorFragmentos,
  FragmentoRecuperado,
} from "../interfaces/chat.interface";
import {
  MODELO_EMBEDDINGS,
  TOP_K_FRAGMENTOS,
  UMBRAL_SIMILITUD,
} from "../constantes/chat.constantes";

/**
 * Recuperación semántica (spec 021): embedding de la pregunta con
 * Workers AI y búsqueda de fragmentos en Vectorize. El texto del
 * fragmento viaja en los metadatos del vector (ver scripts/indexar.mjs).
 */
export class BuscadorRag implements BuscadorFragmentos {
  constructor(
    private ai: BindingAi,
    private indice: BindingVectorize,
  ) {}

  async buscar(pregunta: string): Promise<FragmentoRecuperado[]> {
    const embedding = await this.ai.run(MODELO_EMBEDDINGS, {
      text: [pregunta],
    });
    const vector = embedding.data?.[0];
    if (!vector?.length) {
      throw new Error("Workers AI no devolvió embedding");
    }
    const resultado = await this.indice.query(vector, {
      topK: TOP_K_FRAGMENTOS,
      returnMetadata: "all",
    });
    return (resultado.matches ?? [])
      .filter((m) => m.score >= UMBRAL_SIMILITUD)
      .map((m) => {
        const meta = m.metadata ?? {};
        return {
          documento: String(meta.documento ?? ""),
          seccion: String(meta.seccion ?? ""),
          url: meta.url ? String(meta.url) : undefined,
          texto: String(meta.texto ?? ""),
          similitud: m.score,
        };
      })
      .filter((f) => f.texto && f.documento);
  }
}
