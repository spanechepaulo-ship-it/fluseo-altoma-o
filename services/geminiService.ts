
import { GoogleGenAI } from "@google/genai";

// Always use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAutoReply = async (userMessage: string, context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are a professional WhatsApp Business assistant. 
        Context for this business: ${context}. 
        Keep responses concise, friendly, and helpful. Use emojis where appropriate. 
        Never mention you are an AI. You are a human representative of the company.`,
        temperature: 0.7,
      },
    });

    // Directly access the .text property of GenerateContentResponse
    return response.text || "I'm sorry, I couldn't process that. How else can I help you today?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Thank you for your message! Our team will get back to you shortly.";
  }
};
