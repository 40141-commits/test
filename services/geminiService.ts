import { GoogleGenAI, Type } from "@google/genai";
import { GradingRequest, GradingResult } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const gradeExam = async (request: GradingRequest): Promise<GradingResult> => {
  const { question, studentAnswer, rubric, maxScore } = request;

  const prompt = `
    You are an expert academic grader. Your task is to evaluate a written exam answer based on a question and optional scoring criteria (rubric).
    
    Context:
    - Language: The response MUST be in Thai (ภาษาไทย).
    - Question: ${question}
    - Student Answer: ${studentAnswer}
    - Rubric/Criteria: ${rubric || "Evaluate based on accuracy, completeness, and clarity."}
    - Maximum Score: ${maxScore}

    Instructions:
    1. Analyze the student's answer against the question and rubric.
    2. Assign a fair integer score out of ${maxScore}.
    3. Provide constructive feedback explaining the score.
    4. List specific strengths.
    5. List specific areas for improvement (weaknesses).
    6. Rewrite the answer to show what a perfect score looks like.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { 
              type: Type.INTEGER,
              description: "The score awarded to the student."
            },
            maxScore: { 
              type: Type.INTEGER, 
              description: "The maximum possible score (should match input)."
            },
            feedback: { 
              type: Type.STRING,
              description: "Detailed explanation of the grading in Thai."
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of things the student did well in Thai."
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of areas where the student missed points or can improve in Thai."
            },
            improvedAnswer: {
              type: Type.STRING,
              description: "An example of a perfect answer in Thai."
            }
          },
          required: ["score", "maxScore", "feedback", "strengths", "weaknesses", "improvedAnswer"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response received from AI.");
    }

    const result = JSON.parse(jsonText) as GradingResult;
    return result;

  } catch (error) {
    console.error("Error grading exam:", error);
    throw error;
  }
};