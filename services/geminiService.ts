import { GoogleGenAI, Type } from "@google/genai";
import { ResumeAnalysis, LearningRoadmap, QuizQuestion } from "../types";

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "";

export const getGeminiClient = () => {
  if (!API_KEY) {
    throw new Error(
      "AI API key missing. Set GEMINI_API_KEY in .env.local or process env.",
    );
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

export const analyzeResume = async (
  resumeText: string,
): Promise<ResumeAnalysis> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following resume text and provide a comprehensive career assessment. 
    Resume Text: ${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "ATS score from 0-100" },
          summary: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          atsOptimizations: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: [
          "score",
          "summary",
          "strengths",
          "weaknesses",
          "suggestedSkills",
          "atsOptimizations",
        ],
      },
    },
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    throw new Error("Failed to parse resume analysis response");
  }
};

export const generateLearningPlan = async (
  targetRole: string,
  currentSkills: string[],
): Promise<LearningRoadmap> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a personalized 4-phase learning roadmap for someone aiming to be a ${targetRole}. 
    Current skills: ${currentSkills.join(", ")}. 
    Include simulated YouTube resource links.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          duration: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phase: { type: Type.STRING },
                topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                resources: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      type: { type: Type.STRING },
                      url: { type: Type.STRING },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
  return JSON.parse(response.text || "{}");
};

export const generateQuiz = async (topic: string): Promise<QuizQuestion[]> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 high-quality multiple choice questions for the topic: ${topic}. Difficulty: Intermediate.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.NUMBER },
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: {
              type: Type.NUMBER,
              description: "Index of the correct option (0-3)",
            },
          },
          required: ["id", "question", "options", "correctAnswer"],
        },
      },
    },
  });
  return JSON.parse(response.text || "[]");
};

export const searchJobs = async (
  role: string,
  location: string = "Remote",
): Promise<
  {
    title: string;
    company: string;
    location: string;
    description: string;
    url: string;
  }[]
> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Return only JSON array containing 5 job objects with keys: title, company, location, description, url for role=${role} location=${location}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            company: { type: Type.STRING },
            location: { type: Type.STRING },
            description: { type: Type.STRING },
            url: { type: Type.STRING },
          },
          required: ["title", "company", "location", "description", "url"],
        },
      },
    },
  });

  try {
    const parsed = JSON.parse(response.text || "[]");
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (e) {
    return [];
  }
};

export const createInterviewChat = (
  topic: string,
  role: string = "Software Engineer",
) => {
  const ai = getGeminiClient();
  return ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `You are an expert technical interviewer for the role of ${role}. 
      The topic of the interview is ${topic}. 
      Conduct a realistic interview. Start by introducing yourself and asking the first question. 
      Ask one question at a time. After the user answers, provide brief feedback if necessary and then ask the next question. 
      Keep the tone professional and encouraging.`,
    },
  });
};
