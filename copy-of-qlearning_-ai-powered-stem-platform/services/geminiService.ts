
import { GoogleGenAI, Type } from "@google/genai";
import { LearningPath, LearningModule } from "../types";

// Always use process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLearningPath = async (query: string, background: string): Promise<LearningPath> => {
  // Use gemini-3-flash-preview for high-speed generation
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `STEM Expert: Generate a FAST 3-module path for "${query}" (${background}). 
    Each module: 3 steps max. 
    Step: text (max 2 sentences), simulationType (physics/math/biology), simulationConfig (minimal JSON), interactionHint.
    Include 3 finalQuiz questions per module.
    Output: STRICT JSON. Be ultra-concise.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          modules: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                content: { type: Type.STRING },
                steps: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      text: { type: Type.STRING },
                      simulationType: { type: Type.STRING },
                      simulationConfig: { type: Type.OBJECT },
                      interactionHint: { type: Type.STRING },
                      checkpoint: {
                        type: Type.OBJECT,
                        properties: {
                          question: { type: Type.STRING },
                          options: { type: Type.ARRAY, items: { type: Type.STRING } },
                          correctAnswer: { type: Type.INTEGER },
                          explanation: { type: Type.STRING }
                        },
                        required: ["question", "options", "correctAnswer", "explanation"]
                      }
                    },
                    required: ["id", "text", "simulationType", "simulationConfig"]
                  }
                },
                finalQuiz: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctAnswer: { type: Type.INTEGER },
                      explanation: { type: Type.STRING }
                    },
                    required: ["question", "options", "correctAnswer", "explanation"]
                  }
                },
                relatedTerms: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["id", "title", "content", "steps", "finalQuiz"]
            }
          }
        },
        required: ["topic", "modules"]
      }
    }
  });

  const text = response.text || '{"topic": "", "modules": []}';
  try {
    const data = JSON.parse(text);
    return {
      topic: data.topic || query,
      modules: (data.modules || []).map((m: any) => ({
        ...m,
        steps: (m.steps || []).map((s: any) => ({ ...s, id: s.id || Math.random().toString(36) })),
        finalQuiz: m.finalQuiz || []
      }))
    };
  } catch (e) {
    console.error("Failed to parse AI response:", e);
    return { topic: query, modules: [] };
  }
};

export const generateTermDefinition = async (term: string): Promise<string> => {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Quick definition: "${term}" in 2 sentences.`
    });
    return response.text || '';
};
