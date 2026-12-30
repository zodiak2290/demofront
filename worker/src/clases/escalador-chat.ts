import {
  IdiomaChat,
  MotivoEscalacion,
  VisitanteEscalacion,
} from "../interfaces/chat.interface";
import {
  CORREOS_PROPIOS,
  MAX_ESCALACIONES_DIA,
  PATRONES_CONTACTO,
  PATRONES_INTENCION,
  PATRONES_TEMA_CLAVE,
  REGEX_CORREO,
  REGEX_TELEFONO,
} from "../constantes/chat.constantes";

export interface DeteccionEscalacion {
  motivo: MotivoEscalacion;
  /** Correo que el visitante dejó a propósito, si lo hay. */
  correoVisitante?: string;
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Detección determinista de los únicos tres disparadores de la spec 022.
 * Sin clasificación por LLM: patrones ES/EN acotados para no generar
 * spam. `sinFragmentos` indica que el RAG ya buscó y no encontró nada.
 */
export function detectarEscalacion(
  pregunta: string,
  sinFragmentos: boolean,
): DeteccionEscalacion | null {
  const texto = normalizar(pregunta);
  const correo = pregunta.match(REGEX_CORREO)?.[0];
  const correoVisitante =
    correo && !CORREOS_PROPIOS.includes(correo.toLowerCase())
      ? correo
      : undefined;

  if (PATRONES_INTENCION.some((p) => p.test(texto))) {
    return { motivo: "intencion_contacto", correoVisitante };
  }
  const dejaContacto =
    (correoVisitante !== undefined || REGEX_TELEFONO.test(pregunta)) &&
    PATRONES_CONTACTO.some((p) => p.test(texto));
  if (dejaContacto) {
    return { motivo: "datos_contacto", correoVisitante };
  }
  if (
    sinFragmentos &&
    PATRONES_TEMA_CLAVE.some((p) => p.test(texto))
  ) {
    return { motivo: "tema_clave_sin_respuesta", correoVisitante };
  }
  return null;
}

const ETIQUETAS_MOTIVO: Record<MotivoEscalacion, string> = {
  intencion_contacto: "Intención explícita de contacto laboral",
  datos_contacto: "El visitante dejó sus datos de contacto",
  tema_clave_sin_respuesta: "Tema clave sin respuesta en las fuentes",
};

/**
 * Envío del aviso por Resend con topes anti-spam en memoria del isolate:
 * 1 por IP cada 24 h y un máximo diario global. Sin API key configurada
 * no envía nada y devuelve false (el chat no afirma haber avisado).
 */
export class EscaladorChat {
  private ultimaPorIp = new Map<string, number>();
  private conteoDia = { dia: "", total: 0 };

  constructor(
    private apiKey: string | undefined,
    private destino: string | undefined,
    private remitente: string | undefined,
  ) {}

  async escalar(
    ip: string,
    deteccion: DeteccionEscalacion,
    pregunta: string,
    idioma: IdiomaChat,
    visitante: VisitanteEscalacion,
    ahora: number = Date.now(),
  ): Promise<boolean> {
    if (!this.apiKey || !this.destino || !this.remitente) {
      return false;
    }
    const dia = new Date(ahora).toISOString().slice(0, 10);
    if (this.conteoDia.dia !== dia) {
      this.conteoDia = { dia, total: 0 };
    }
    const ultima = this.ultimaPorIp.get(ip) ?? 0;
    if (
      ahora - ultima < 24 * 60 * 60 * 1000 ||
      this.conteoDia.total >= MAX_ESCALACIONES_DIA
    ) {
      return false;
    }
    // Reservar antes de enviar: dos mensajes seguidos no duplican aviso.
    this.ultimaPorIp.set(ip, ahora);
    this.conteoDia.total += 1;

    const lineas = [
      "El chat IA de tu portafolio escaló este mensaje (spec 022).",
      "",
      `Motivo: ${ETIQUETAS_MOTIVO[deteccion.motivo]}`,
      `Idioma: ${idioma}`,
      `Nombre del visitante: ${visitante.nombre}`,
      `Número del visitante: ${visitante.telefono}`,
      `Correo del visitante: ${visitante.correo}`,
      "El visitante confirmó el envío de este aviso.",
      "",
      "Mensaje del visitante:",
      pregunta,
    ];
    try {
      const respuesta = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Chat IA <${this.remitente}>`,
          to: [this.destino],
          reply_to: visitante.correo,
          subject: `[Chat IA] ${ETIQUETAS_MOTIVO[deteccion.motivo]} — ${visitante.nombre}`,
          text: lineas.join("\n"),
        }),
        signal: AbortSignal.timeout(5000),
      });
      return respuesta.ok;
    } catch {
      return false;
    }
  }
}
