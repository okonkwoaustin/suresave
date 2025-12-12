import { GoogleGenAI } from "@google/genai";
import { Transaction, Goal } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const getFinancialAdvice = async (
  userMessage: string,
  transactions: Transaction[],
  goals: Goal[],
  language: string = 'English'
): Promise<string> => {
  try {
    const context = `
      User Context:
      Language Preference: ${language}
      Currency: Nigerian Naira (₦)
      Transactions: ${JSON.stringify(transactions.slice(-50))}
      Savings Goals: ${JSON.stringify(goals)}
      
      System Instruction:
      You are SureSave's AI Financial Advisor. Your goal is to help the user save money, budget better, and reach their financial goals.
      - Respond IN THE LANGUAGE: ${language}. If the user speaks English, use English. If Yoruba/Hausa/Igbo, try to adapt or use simple English if you aren't fluent, but respect the cultural context of Nigeria.
      - Use Naira (₦) for currency.
      - Be encouraging but realistic.
      - Keep answers concise (under 200 words).
      - If the user has no data, give general advice on saving from gigs/jobs.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        { role: 'user', parts: [{ text: context }] },
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: "You are a helpful, expert financial assistant named SureSave AI.",
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the financial brain right now. Please check your internet connection.";
  }
};
