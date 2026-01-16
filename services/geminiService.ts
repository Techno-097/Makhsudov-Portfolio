import { GoogleGenAI } from "@google/genai";
import { HERO_CONTENT, SKILLS, PROJECTS, CONTACT_INFO } from "../constants";

let aiClient: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

// Helper to construct context with language awareness
const getSystemContext = (languageCode: string) => `
You are the advanced AI Assistant embedded in ${HERO_CONTENT.name}'s professional portfolio website.
Your persona is sophisticated, tech-savvy, and helpful.

CURRENT USER LANGUAGE: ${languageCode.toUpperCase()}
IMPORTANT: You MUST reply in ${languageCode.toUpperCase()}.

CORE DATA:
- Name: ${HERO_CONTENT.name}
- Role: ${HERO_CONTENT.role} (Senior Level)
- Skills: ${SKILLS.map(s => s.name).join(', ')}
- Contact: Telegram (${CONTACT_INFO.telegramWork}), Instagram (${CONTACT_INFO.instagram}).

INSTRUCTIONS:
1. Tone: Professional, confident, yet approachable.
2. Brevity: Keep responses punchy and visually easy to read.
3. Goal: Convince the user that ${HERO_CONTENT.name} is the best developer for their job.

If asked about pricing, say: "Rates depend on the project scope. Please contact Abdulbasir directly via Telegram for a quote." (Translate this to target language).
`;

export const sendMessageToGemini = async (userMessage: string, languageCode: string = 'en'): Promise<string> => {
  if (!aiClient) {
    return languageCode === 'uz' 
      ? "AI moduli oflayn rejimda. Iltimos API kalitini tekshiring." 
      : "AI Module Offline. Please check API Key configuration.";
  }

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: getSystemContext(languageCode),
      },
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return languageCode === 'uz'
      ? "Ulanishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring."
      : "Connection interrupted. Please try again.";
  }
};