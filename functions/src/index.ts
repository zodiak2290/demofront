import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { GeminiProveedor } from "./clases/gemini-proveedor";
import { LimitadorTasa } from "./clases/limitador-tasa";
import { ManejadorChat } from "./clases/manejador-chat";
import {
  MAX_PREGUNTAS_POR_DIA,
  MAX_PREGUNTAS_POR_MINUTO,
  MODELO_POR_DEFECTO,
  ORIGENES_PERMITIDOS,
} from "./constantes/chat.constantes";

// La API key vive solo como secreto de Firebase (Secret Manager):
//   firebase functions:secrets:set GEMINI_API_KEY
const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");

const limitador = new LimitadorTasa(
  MAX_PREGUNTAS_POR_MINUTO,
  MAX_PREGUNTAS_POR_DIA,
);

/**
 * Proxy del chat IA (spec 006). Contrato:
 * POST { pregunta: string, idioma: 'es' | 'en' } -> { respuesta: string }
 * Hosting lo expone en /api/chat-ia mediante rewrite (firebase.json).
 */
export const chatIa = onRequest(
  {
    region: "us-central1",
    cors: ORIGENES_PERMITIDOS,
    secrets: [GEMINI_API_KEY],
    maxInstances: 3,
    timeoutSeconds: 30,
    memory: "256MiB",
  },
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({ error: "metodo_no_permitido" });
      return;
    }
    const proveedor = new GeminiProveedor(
      GEMINI_API_KEY.value(),
      process.env.GEMINI_MODEL ?? MODELO_POR_DEFECTO,
    );
    const manejador = new ManejadorChat(proveedor, limitador);
    const resultado = await manejador.atender(req.ip ?? "desconocida", req.body);
    res.status(resultado.estado).json(resultado.cuerpo);
  },
);
