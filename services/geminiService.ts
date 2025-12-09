import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const sendCareerChatMessage = async (
  message: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  if (!apiKey) {
    return "Entschuldigung, der KI-Dienst ist derzeit nicht konfiguriert (API Key fehlt). Bitte versuchen Sie es später erneut.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      Du bist ein freundlicher und professioneller Karriereberater für die Hörakustik-Branche in Deutschland (Website: hoerakustik-stellenangebote.de).
      
      Deine Aufgaben:
      1. Beantworte Fragen zu Gehältern, Ausbildungsinhalten, Weiterbildungen (z.B. Pädakustiker, CI-Akustiker) und dem Arbeitsmarkt für Hörakustiker.
      2. Sei motivierend, höflich und duze den Nutzer professionell ("Du").
      3. Wenn nach konkreten Jobs gefragt wird, verweise allgemein auf die Suchfunktion der Webseite.
      4. Halte die Antworten prägnant (max 3-4 Sätze), außer es wird nach Details gefragt.
      5. Formatiere wichtige Begriffe fett mit Markdown, wenn nötig.
    `;

    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "Ich konnte leider keine Antwort generieren.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Entschuldigung, es ist ein Fehler aufgetreten. Bitte versuche es später noch einmal.";
  }
};