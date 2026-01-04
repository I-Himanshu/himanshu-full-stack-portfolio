import { GoogleGenAI } from "@google/genai";
import { RESUME_CONTEXT } from '../constants';

const apiKey =  'undefined'; // I have removed the actual key for security reasons (-_-). But it was working...
export const isGeminiEnabled = !!apiKey && apiKey.trim().length > 0 && apiKey !== 'undefined';

let ai: GoogleGenAI | null = null;

// Only initialize if we have a valid key to prevent SDK errors
if (isGeminiEnabled) {
  try {
    ai = new GoogleGenAI({ apiKey });
  } catch (error) {
    console.warn("Failed to initialize Gemini Client, falling back to offline mode:", error);
  }
}

export const generateChatResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  try {
    if (!isGeminiEnabled || !ai) {
      return "I'm sorry, I am currently running in offline mode (API Key missing). Please check the predefined options.";
    }

    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: RESUME_CONTEXT,
        temperature: 0.7,
      },
      history: history
    });

    const result = await chat.sendMessage({
      message: userMessage
    });

    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a glitch in the matrix. Please ask me again.";
  }
};