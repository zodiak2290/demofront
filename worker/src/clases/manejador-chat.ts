import {
  BuscadorFragmentos,
  FuenteChat,
  IdiomaChat,
  ProveedorModelo,
  RespuestaChat,
} from "../interfaces/chat.interface";
import {
  AVISO_OFERTA_ESCALACION,
  AVISO_SIN_ESCALAR,
  CORREOS_PROPIOS,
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
    const datos = (cuerpo ?? {}) as Record<string, unknown>;
    if (datos.accion === "escalar") {
      return this.confirmarEscalacion(ip, datos);
    }
    const { pregunta, idioma } = datos as {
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
      // Solo se ofrece el aviso; el correo sale únicamente si el
      // visitante confirma con su nombre, número y correo.
      const deteccion = detectarEscalacion(texto, !fragmentos.length);
      const escalado = false;
      const ofertaEscalacion = deteccion
        ? {
            motivo: deteccion.motivo,
            correoVisitante: deteccion.correoVisitante,
          }
        : undefined;
      const aviso = deteccion
        ? AVISO_OFERTA_ESCALACION[idiomaSeguro]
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
            ofertaEscalacion,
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
          ofertaEscalacion,
        },
      };
    } catch {
      // Error genérico: nunca filtrar detalles internos ni la key.
      return { estado: 502, cuerpo: { error: "modelo_no_disponible" } };
    }
  }

  /**
   * Envío confirmado por el visitante: revalida que el mensaje original
   * siga cayendo en uno de los tres casos específicos y que vengan
   * nombre, número y correo válidos. Sin confirmación no se manda nada.
   */
  private async confirmarEscalacion(
    ip: string,
    datos: Record<string, unknown>,
  ): Promise<ResultadoChat> {
    const idiomaSeguro: IdiomaChat = datos.idioma === "en" ? "en" : "es";
    const pregunta =
      typeof datos.pregunta === "string" ? datos.pregunta.trim() : "";
    const v = (datos.visitante ?? {}) as Record<string, unknown>;
    const nombre = typeof v.nombre === "string" ? v.nombre.trim() : "";
    const telefono =
      typeof v.telefono === "string" ? v.telefono.trim() : "";
    const correo =
      typeof v.correo === "string" ? v.correo.trim().toLowerCase() : "";
    const digitos = telefono.replace(/\D/g, "");
    if (
      datos.confirmado !== true ||
      !pregunta ||
      pregunta.length > MAX_CARACTERES_PREGUNTA ||
      nombre.length < 2 ||
      nombre.length > 80 ||
      digitos.length < 7 ||
      digitos.length > 15 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo) ||
      CORREOS_PROPIOS.includes(correo)
    ) {
      return { estado: 400, cuerpo: { error: "datos_escalacion_invalidos" } };
    }
    if (!this.limitador.permitir(ip)) {
      return { estado: 429, cuerpo: { error: "limite_alcanzado" } };
    }
    try {
      const fragmentos = await this.buscador.buscar(pregunta);
      const deteccion = detectarEscalacion(pregunta, !fragmentos.length);
      if (!deteccion) {
        return { estado: 400, cuerpo: { error: "caso_no_escalable" } };
      }
      const escalado = await this.escalador.escalar(
        ip,
        deteccion,
        pregunta,
        idiomaSeguro,
        { nombre, telefono, correo },
      );
      return {
        estado: 200,
        cuerpo: {
          respuesta: escalado
            ? idiomaSeguro === "en"
              ? "Notice sent to Alberto. He can reply to your email or phone."
              : "Aviso enviado a Alberto. Puede responderte a tu correo o número."
            : AVISO_SIN_ESCALAR[idiomaSeguro],
          fuentes: [],
          escalado,
        },
      };
    } catch {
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
