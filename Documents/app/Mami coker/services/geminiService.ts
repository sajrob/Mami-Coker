import { GoogleGenAI, Type } from "@google/genai";
import { TradeCategory } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize carefully to avoid crashes if key is missing in dev
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

/**
 * Enhances a simple user description into a professional bio.
 */
export const enhanceBio = async (rawInput: string, name: string, category: string): Promise<string> => {
  if (!ai) return rawInput;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User Name: ${name}
Category: ${category}
Raw Input: ${rawInput}

Task: Rewrite the raw input into a short, professional, and trustworthy bio (max 180 characters) for a freelancer profile on the "Mami Coker" app. Keep it friendly but skilled. Don't use hashtags.`,
      config: {
        maxOutputTokens: 100,
      }
    });

    return response.text?.trim() || rawInput;
  } catch (error) {
    console.error("Gemini bio enhancement failed:", error);
    return rawInput;
  }
};

/**
 * Parses a natural language search query to determine category and keywords.
 */
export const parseSearchIntent = async (query: string): Promise<{ category: TradeCategory | null, keywords: string[] }> => {
  if (!ai) return { category: null, keywords: [query] };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Query: "${query}"
      
      Available Categories: ${Object.values(TradeCategory).join(', ')}
      
      Task: Analyze the query. If it strongly matches a category, return that category. Also extract 1-3 main keywords. Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              enum: [...Object.values(TradeCategory), "null"],
              nullable: true
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      category: result.category === "null" ? null : result.category,
      keywords: result.keywords || [query]
    };
  } catch (error) {
    console.error("Gemini search parsing failed:", error);
    return { category: null, keywords: [query] };
  }
};