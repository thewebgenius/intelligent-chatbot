
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

export function startChatSession(): Chat {
  return ai.chats.create({
    model: model,
    config: {
      systemInstruction: 'You are a helpful and creative AI assistant. Your responses should be informative and engaging. Use markdown for formatting when appropriate.',
    },
  });
}
