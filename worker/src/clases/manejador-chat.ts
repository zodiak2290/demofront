import {
  BuscadorFragmentos,
  FuenteChat,
  IdiomaChat,
  ProveedorModelo,
  RespuestaChat,
} from "../interfaces/chat.interface";
import {
  MAX_CARACTERES_PREGUNTA,
  RESPUESTA_SIN_DATO,
  promptSistema,
} from "../constantes/chat.constantes";
import { LimitadorTasa } from "./limitador-tasa";

export interface ResultadoChat {
  estado: number;
  cuerpo: RespuestaChat | { error: string };
}

/**
 * Lógica del proxy separada del transporte HTTP: validación, rate limit
 * (antes de gastar cómputo), recuperación RAG y llamada al modelo.
 * Sin persistencia ni logs del contenido.
 */
export class ManejadorChat {
  constructor(
    private proveedor: ProveedorModelo,
    private limitador: LimitadorTasa,
    private buscador: BuscadorFragmentos,
  ) {}

  async atender(ip: string, cuerpo: unknown): Promise<ResultadoChat> {
    const { pregunta, idioma } = (cuerpo ?? {}) as {
      pregunta?: unknown;
      idioma?: unknown;
    };
    if (typeof pregunta !== "string" || !pregunta.trim()) {
      return { estado: 400, cuerpo: { error: "pregunta_requerida" } };
    }
    if (pregunta.trim().length > MAX_CARACTERES_PREGUNTA) {
      return { estado: 400, cuerpo: { error: "pregunta_muy_larga" } };
    }
    if (!this.limitador.permitir(ip)) {
      return { estado: 429, cuerpo: { error: "limite_alcanzado" } };
    }
    const idiomaSeguro: IdiomaChat = idioma === "en" ? "en" : "es";
    try {
      const fragmentos = await this.buscador.buscar(pregunta.trim());
      if (!fragmentos.length) {
        // Fallback honesto: sin fragmentos relevantes no se inventa
        // y ni siquiera se llama al modelo.
        return {
          estado: 200,
          cuerpo: { respuesta: RESPUESTA_SIN_DATO[idiomaSeguro], fuentes: [] },
        };
      }
      const respuesta = await this.proveedor.responder(
        promptSistema(idiomaSeguro, fragmentos),
        pregunta.trim(),
      );
      return {
        estado: 200,
        cuerpo: { respuesta, fuentes: this.fuentesUnicas(fragmentos) },
      };
    } catch {
      // Error genérico: nunca filtrar detalles internos ni la key.
      return { estado: 502, cuerpo: { error: "modelo_no_disponible" } };
    }
  }

  private fuentesUnicas(
    fragmentos: Array<FuenteChat>,
  ): FuenteChat[] {
    const vistas = new Set<string>();
    return fragmentos.filter((f) => {
      const clave = `${f.documento}|${f.seccion}`;
      if (vistas.has(clave)) return false;
      vistas.add(clave);
      return true;
    }).map(({ documento, seccion, url }) => ({ documento, seccion, url }));
  }
}
