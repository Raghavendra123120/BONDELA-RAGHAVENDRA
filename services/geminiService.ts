

import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
// Fix: Import `PortfolioAllocation` to enforce strong typing.
import { UserProfile, GroundingChunk, PortfolioAllocation } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: Update the function signature to return a strongly-typed `PortfolioAllocation`.
export const getPortfolioAllocation = async (profile: UserProfile): Promise<{ allocation: PortfolioAllocation, rationale: string }> => {
  const prompt = `
    Act as a professional financial advisor. Based on the following user profile, generate a personalized investment portfolio allocation.
    User Profile:
    - Age: ${profile.age}
    - Annual Income: $${profile.annualIncome}
    - Investment Amount: $${profile.investmentAmount}
    - Investment Horizon: ${profile.investmentHorizon} years
    - Risk Tolerance: ${profile.riskProfile}

    Provide the allocation as a JSON object with asset classes (e.g., 'US Large Cap Stocks', 'International Stocks', 'Government Bonds', 'Corporate Bonds', 'Real Estate (REITs)', 'Commodities', 'Cash/Equivalents') as keys and their percentage allocation as values (integers).
    Also, provide a concise, one-paragraph rationale for this specific allocation, explaining how it aligns with the user's profile.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            allocation: {
              type: Type.OBJECT,
              description: "Asset allocation percentages.",
              properties: {
                  'US Large Cap Stocks': { type: Type.INTEGER },
                  'International Stocks': { type: Type.INTEGER },
                  'Government Bonds': { type: Type.INTEGER },
                  'Corporate Bonds': { type: Type.INTEGER },
                  'Real Estate (REITs)': { type: Type.INTEGER },
                  'Commodities': { type: Type.INTEGER },
                  'Cash/Equivalents': { type: Type.INTEGER },
              }
            },
            rationale: {
              type: Type.STRING,
              description: "A brief explanation for the portfolio allocation."
            }
          }
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);

    // Validate that percentages sum to 100
    const total = Object.values(parsedResponse.allocation).reduce((sum: number, val: unknown) => sum + (typeof val === 'number' ? val : 0), 0);
    if (Math.abs(total - 100) > 2) { // Allow for small rounding errors
        console.warn("Portfolio allocation does not sum to 100%", parsedResponse.allocation);
        // Normalize allocation
        const normalizedAllocation: { [key: string]: number } = {};
        for(const key in parsedResponse.allocation) {
            // Fix: Ensure that the value from the parsed JSON is a number before using it in an arithmetic operation.
            const value = parsedResponse.allocation[key];
            normalizedAllocation[key] = Math.round(((typeof value === 'number' ? value : 0) / total) * 100);
        }
        // Fix: Use the normalized values to calculate the total and adjust if necessary due to rounding.
        const normalizedTotal = Object.values(normalizedAllocation).reduce((s, v) => s + v, 0);
        if(normalizedTotal !== 100 && Object.keys(normalizedAllocation).length > 0) {
           const firstKey = Object.keys(normalizedAllocation)[0];
           normalizedAllocation[firstKey] += (100 - normalizedTotal);
        }
        parsedResponse.allocation = normalizedAllocation;
    }
    
    return parsedResponse;
  } catch (error) {
    console.error("Error fetching portfolio allocation:", error);
    throw new Error("Failed to generate portfolio advice. Please try again.");
  }
};


export const getMarketInsights = async (topic: string): Promise<{ analysis: string, sources: GroundingChunk[] }> => {
  const prompt = `
    Act as a senior financial analyst. Provide a concise but comprehensive analysis of the following topic: "${topic}".
    Include the following sections in your analysis:
    1.  **Overview:** A brief summary of the company or market trend.
    2.  **Key Strengths & Opportunities:** What are the major positive factors and potential growth areas?
    3.  **Key Weaknesses & Threats:** What are the significant risks and challenges?
    4.  **Recent Performance & Outlook:** Briefly mention recent performance and provide a forward-looking perspective.

    Your analysis should be clear, well-structured, and easy for an average investor to understand.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const analysis = response.text;
    const sources = (response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[]) || [];

    return { analysis, sources };
  } catch (error) {
    console.error("Error fetching market insights:", error);
    throw new Error("Failed to generate market insights. Please try again.");
  }
};
