import { IdiomaChat, TextosChat } from '../interfaces/chat.interface';

export const MAX_CARACTERES_PREGUNTA = 500;

export const PREGUNTAS_SUGERIDAS: Record<IdiomaChat, string[]> = {
  es: [
    '¿Tiene experiencia en banca?',
    '¿Qué stack domina?',
    '¿Trabaja remoto desde dónde?',
    '¿Cuál es su nivel de inglés?',
  ],
  en: [
    'Does he have banking experience?',
    'What stack does he master?',
    'Where does he work remotely from?',
    'What is his English level?',
  ],
};

export const TEXTOS_CHAT: Record<IdiomaChat, TextosChat> = {
  es: {
    titulo: 'Pregúntale a la IA sobre Alberto',
    intro:
      'Un asistente con IA responde sobre su experiencia profesional usando solo los datos de su perfil.',
    aviso:
      'Respuestas generadas por IA a partir de su CV. Para datos formales, contacta a Alberto.',
    placeholder: 'Escribe tu pregunta…',
    enviar: 'Enviar',
    cargando: 'Pensando…',
    errorGenerico:
      'No pude responder ahora. Inténtalo de nuevo en un momento o contacta a Alberto directamente.',
    errorLimite:
      'Alcanzaste el límite de preguntas por ahora. Espera un minuto e inténtalo de nuevo.',
    etiquetaPreguntas: 'Preguntas sugeridas',
    etiquetaHistorial: 'Conversación con el asistente',
    tu: 'Tú',
    asistente: 'Asistente IA',
    fuentes: 'Fuentes',
    avisoEscalado: 'Aviso enviado a Alberto',
    comoFuncionaTitulo: 'Cómo funciona (RAG)',
    comoFunciona:
      'CV y proyectos → fragmentos → embeddings (Workers AI) → Vectorize → búsqueda semántica → Gemini responde citando fuentes.',
  },
  en: {
    titulo: 'Ask the AI about Alberto',
    intro:
      'An AI assistant answers questions about his professional experience using only his profile data.',
    aviso:
      'AI-generated answers based on his CV. For formal details, contact Alberto.',
    placeholder: 'Type your question…',
    enviar: 'Send',
    cargando: 'Thinking…',
    errorGenerico:
      'I could not answer right now. Try again in a moment or contact Alberto directly.',
    errorLimite:
      'You reached the question limit for now. Wait a minute and try again.',
    etiquetaPreguntas: 'Suggested questions',
    etiquetaHistorial: 'Conversation with the assistant',
    tu: 'You',
    asistente: 'AI assistant',
    fuentes: 'Sources',
    avisoEscalado: 'Notice sent to Alberto',
    comoFuncionaTitulo: 'How it works (RAG)',
    comoFunciona:
      'CV and projects → chunks → embeddings (Workers AI) → Vectorize → semantic search → Gemini answers citing sources.',
  },
};
