import {
  IdiomaChat,
  ProveedorModelo,
  RespuestaChat,
} from "../interfaces/chat.interface";
import {
  MAX_CARACTERES_PREGUNTA,
  promptSistema,
} from "../constantes/chat.constantes";
import { LimitadorTasa } from "./limitador-tasa";

export interface ResultadoChat {
  estado: number;
  cuerpo: RespuestaChat | { error: string };
}

/**
 * Lógica del proxy separada del transporte HTTP: validación, rate limit
 * y llamada al modelo. Sin persistencia ni logs del contenido.
 */
export class ManejadorChat {
  constructor(
    private proveedor: ProveedorModelo,
    private limitador: LimitadorTasa,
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
      const respuesta = await this.proveedor.responder(
        promptSistema(idiomaSeguro),
        pregunta.trim(),
      );
      return { estado: 200, cuerpo: { respuesta } };
    } catch {
      // Error genérico: nunca filtrar detalles internos ni la key.
      return { estado: 502, cuerpo: { error: "modelo_no_disponible" } };
    }
  }
}
