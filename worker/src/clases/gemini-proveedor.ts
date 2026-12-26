import { ProveedorModelo } from "../interfaces/chat.interface";
import {
  MAX_TOKENS_SALIDA,
  TIMEOUT_MODELO_MS,
} from "../constantes/chat.constantes";

/**
 * Proveedor Gemini encapsulado (spec 006). La API key llega como secreto
 * del Worker y nunca sale del servidor.
 */
export class GeminiProveedor implements ProveedorModelo {
  constructor(
    private apiKey: string,
    private modelo: string,
  ) {}

  async responder(promptSistema: string, pregunta: string): Promise<string> {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      `${this.modelo}:generateContent`;
    const respuesta = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": this.apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: promptSistema }] },
        contents: [{ role: "user", parts: [{ text: pregunta }] }],
        generationConfig: {
          maxOutputTokens: MAX_TOKENS_SALIDA,
        },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MODELO_MS),
    });
    if (!respuesta.ok) {
      console.error(`Gemini respondió ${respuesta.status}`);
      throw new Error(`Gemini respondió ${respuesta.status}`);
    }
    const datos = (await respuesta.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const texto = datos.candidates?.[0]?.content?.parts
      ?.map((parte) => parte.text ?? "")
      .join("")
      .trim();
    if (!texto) {
      throw new Error("Gemini no devolvió texto");
    }
    return texto;
  }
}
