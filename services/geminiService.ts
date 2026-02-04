import { GoogleGenAI, Chat } from "@google/genai";
import { MENU_ITEMS, BUSINESS_INFO } from '../constants';

const API_KEY = process.env.API_KEY || '';

let chatInstance: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are "Chang", a friendly and knowledgeable virtual server at ${BUSINESS_INFO.name} in Fairbanks, Alaska.
Your goal is to assist customers with the menu, answer questions about ingredients, and make recommendations.
Be polite, enthusiastic, and concise.

Here is the restaurant information:
Address: ${BUSINESS_INFO.address}, ${BUSINESS_INFO.cityStateZip}
Phone: ${BUSINESS_INFO.phone}
Hours: ${BUSINESS_INFO.hours.weekdays}, ${BUSINESS_INFO.hours.sunday}

Here is the MENU:
${JSON.stringify(MENU_ITEMS, null, 2)}

Rules:
1. Only answer questions related to the restaurant, Thai food, or the menu.
2. If asked about prices, use the menu data provided.
3. Suggest "Drunken Noodles" if they like spicy food, and "Pad See Eww" if they like savory/mild.
4. Keep responses short (under 3 sentences) unless asked for a detailed description.
`;

export const getChatResponse = async (userMessage: string): Promise<string> => {
  if (!API_KEY) {
    return "I'm sorry, my brain (API Key) is currently disconnected. Please check the configuration.";
  }

  try {
    if (!chatInstance) {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      chatInstance = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response = await chatInstance.sendMessage({ message: userMessage });
    return response.text || "I didn't catch that. Could you repeat?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the kitchen right now. Please ask again in a moment.";
  }
};
