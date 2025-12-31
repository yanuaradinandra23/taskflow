import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSubtasks = async (taskText: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Break down the following task into 3-5 smaller, actionable subtasks. Keep them concise. Task: "${taskText}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    const parsed = JSON.parse(jsonText);
    return parsed.subtasks || [];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};

export const generateDailyPlan = async (tasks: string[]): Promise<string> => {
  try {
    const tasksList = tasks.join(", ");
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `I have these tasks to do: [${tasksList}]. Create a concise, motivated 1-paragraph summary plan on how I should tackle my day. Suggest which one to do first ("Eat the Frog"). Do not use markdown formatting, just plain text.`
    });
    return response.text || "Focus on your highest priority task first.";
  } catch (error) {
    return "Could not generate plan at this time.";
  }
};