import {
  BuscadorFragmentos,
  FuenteChat,
  IdiomaChat,
  ProveedorModelo,
  RespuestaChat,
} from "../interfaces/chat.interface";
import {
  AVISO_ESCALADO,
  AVISO_SIN_ESCALAR,
  MAX_CARACTERES_PREGUNTA,
  RESPUESTA_SIN_DATO,
  promptSistema,
} from "../constantes/chat.constantes";
import { LimitadorTasa } from "./limitador-tasa";
import { detectarEscalacion, EscaladorChat } from "./escalador-chat";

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
    private escalador: EscaladorChat,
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
    const texto = pregunta.trim();
    try {
      const fragmentos = await this.buscador.buscar(texto);
      // Spec 022: escalar solo en los tres casos específicos; el tema
      // clave exige que el RAG ya haya buscado sin encontrar respuesta.
      const deteccion = detectarEscalacion(texto, !fragmentos.length);
      const escalado = deteccion
        ? await this.escalador.escalar(ip, deteccion, texto, idiomaSeguro)
        : false;
      const aviso = deteccion
        ? escalado
          ? AVISO_ESCALADO[idiomaSeguro]
          : AVISO_SIN_ESCALAR[idiomaSeguro]
        : null;
      if (!fragmentos.length) {
        // Fallback honesto: sin fragmentos relevantes no se inventa
        // y ni siquiera se llama al modelo.
        const base = RESPUESTA_SIN_DATO[idiomaSeguro];
        return {
          estado: 200,
          cuerpo: {
            respuesta: aviso ? `${base} ${aviso}` : base,
            fuentes: [],
            escalado,
          },
        };
      }
      const respuesta = await this.proveedor.responder(
        promptSistema(idiomaSeguro, fragmentos),
        texto,
      );
      return {
        estado: 200,
        cuerpo: {
          respuesta: aviso ? `${respuesta}\n\n${aviso}` : respuesta,
          fuentes: this.fuentesUnicas(fragmentos),
          escalado,
        },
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
