
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAuctionInsights = async (auctionTitle: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a highly professional, 2-sentence market evaluation for an auction item titled "${auctionTitle}". 
      Description: ${description}. Focus on why this is a good investment.`,
      config: {
        maxOutputTokens: 100,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Insights Error:", error);
    return "Market insights currently unavailable. This item shows high historical liquidity.";
  }
};
