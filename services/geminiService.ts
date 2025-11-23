import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getStyleAdvice = async (userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "AI service is currently unavailable (Missing API Key).";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are an expert barber and men's style consultant named "TrimGPT".
      Your goal is to recommend hairstyles or beard styles based on the user's description of their face shape, hair type, or occasion.
      Keep answers concise, professional, and encouraging.
      If they ask for a booking, remind them to click the available slots in the app.
      Limit responses to around 50-75 words.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: userQuery,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a suggestion right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the style server right now.";
  }
};