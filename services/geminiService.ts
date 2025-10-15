
import { GoogleGenAI } from "@google/genai";
import { Vital } from '../types';

if (!process.env.API_KEY) {
  // In a real app, this would be handled more gracefully.
  // For this context, we assume it's set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const getVitalsSummary = async (vitals: Vital[]): Promise<string> => {
  try {
    const formattedVitals = vitals.map(v => ({
      date: new Date(v.date).toLocaleDateString(),
      blood_pressure: `${v.systolic}/${v.diastolic} mmHg`,
      heart_rate: `${v.heartRate} bpm`
    }));

    const prompt = `
      You are a friendly and caring health assistant.
      Based on the following vitals data for the past week, provide a simple, positive, and encouraging summary for an elderly user.
      Keep the language very simple and easy to understand.
      DO NOT PROVIDE ANY MEDICAL ADVICE, DIAGNOSIS, OR TREATMENT RECOMMENDATIONS.
      Your goal is to offer encouragement and a gentle overview of the trends.
      For example, you can say things like 'Your heart rate has been mostly steady this week.' or 'It's great that you're keeping track of your numbers.'
      Here is the data:
      ${JSON.stringify(formattedVitals, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating vitals summary:", error);
    return "I'm sorry, I couldn't generate a summary at this time. Please check your connection and try again.";
  }
};
