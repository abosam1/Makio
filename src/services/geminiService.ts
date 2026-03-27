import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TrendReport {
  title: string;
  summary: string;
  trends: {
    topic: string;
    description: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    sourceUrls: string[];
  }[];
  analysis: string;
}

export async function generateTrendReport(topic: string = "general social media trends"): Promise<string> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Search for and analyze the latest social trends related to: "${topic}". 
  Provide a comprehensive report in Markdown format. 
  Include:
  1. A catchy title.
  2. A high-level summary of the current landscape.
  3. A list of specific trending topics with descriptions and sentiment analysis.
  4. A deeper analysis of why these trends are occurring.
  5. References to sources found via Google Search.
  
  Format the output clearly with headers, bullet points, and bold text.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  return response.text || "Failed to generate report.";
}

export async function getGroundingSources(topic: string) {
  const model = "gemini-3-flash-preview";
  const response = await ai.models.generateContent({
    model,
    contents: `What are the top 5 trending topics in ${topic} right now?`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  return chunks?.map(chunk => chunk.web).filter(Boolean) || [];
}
