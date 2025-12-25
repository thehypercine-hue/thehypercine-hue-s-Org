
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, Timeframe } from "../types";

export const analyzeChart = async (
  imageData: string,
  symbol: string,
  timeframe: Timeframe,
  riskPercent: number,
  balance: number
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const prompt = `
    Analyze this trading chart for ${symbol} on the ${timeframe} timeframe.
    As a professional technical analyst, identify the current market structure, trend bias, and potential trade setups.
    
    Current Trading Parameters:
    - Risk per trade: ${riskPercent}%
    - Account Balance: $${balance}
    
    Please return the analysis in a strict JSON format with the following fields:
    - market_bias: "Bullish", "Bearish", or "Range"
    - entry_zone: A tuple [low, high] for entry
    - stoploss: Precise price level
    - targets: Object with t1, t2, t3 levels
    - risk_reward: String (e.g., "1:2.5")
    - position_size: Calculated based on risk parameters
    - confidence: "High", "Medium", or "Low"
    - accuracy: An integer from 0 to 100 representing your internal confidence score in the setup (probability of success)
    - risk_score: "Low", "Medium", or "High" based on market volatility and structure
    - notes: Educational analysis and trade management advice.
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/png",
      data: imageData.split(',')[1],
    },
  };

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          market_bias: { type: Type.STRING },
          entry_zone: { 
            type: Type.ARRAY,
            items: { type: Type.NUMBER },
            minItems: 2,
            maxItems: 2
          },
          stoploss: { type: Type.NUMBER },
          targets: {
            type: Type.OBJECT,
            properties: {
              t1: { type: Type.NUMBER },
              t2: { type: Type.NUMBER },
              t3: { type: Type.NUMBER },
            },
            required: ["t1", "t2", "t3"]
          },
          risk_reward: { type: Type.STRING },
          position_size: { type: Type.STRING },
          confidence: { type: Type.STRING },
          accuracy: { type: Type.INTEGER },
          risk_score: { type: Type.STRING },
          notes: { type: Type.STRING },
        },
        required: ["market_bias", "entry_zone", "stoploss", "targets", "risk_reward", "position_size", "confidence", "accuracy", "risk_score", "notes"]
      },
    },
  });

  const rawJson = response.text || "{}";
  const result = JSON.parse(rawJson);
  
  return {
    ...result,
    id: Math.random().toString(36).substr(2, 9),
    timestamp: Date.now(),
    symbol,
    timeframe,
    imageUrl: imageData
  };
};
