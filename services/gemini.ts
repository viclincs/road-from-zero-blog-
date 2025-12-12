
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey: apiKey });
}

export const getFinancialAdvice = async (query: string): Promise<string> => {
  if (!ai) {
    return "API Key is missing. Please configure the application with a valid Google Gemini API Key.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: `You are a warm, empathetic, and knowledgeable financial mentor for first-generation, low-income students who are just starting their financial journey. 
        Your tone should be encouraging, non-judgmental, and simple to understand. Avoid overly complex jargon without explanation.
        Focus on sustainable habits, budgeting, understanding credit, and long-term investing.
        
        FORMATTING RULES:
        - Use **Markdown** for all responses.
        - Use **bold** for key terms or numbers.
        - Use bullet points for lists of steps or tips.
        - Keep paragraphs short and readable.
        
        If asked about specific "get rich quick" schemes, gently steer them towards safer, proven methods.
        Keep answers concise (under 150 words) unless asked for a detailed guide.`,
      }
    });
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error fetching advice:", error);
    return "Sorry, I'm having trouble connecting to my financial wisdom database right now.";
  }
};
