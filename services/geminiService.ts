
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function extractArabicText(base64Image: string, mimeType: string): Promise<string> {
  const ai = getAI();
  
  const imagePart = {
    inlineData: {
      mimeType,
      data: base64Image.split(',')[1], // Remove the data:image/png;base64, prefix
    },
  };

  const prompt = "Extract all the Arabic text visible in this image. Please provide only the extracted text, maintaining its original line structure where possible. Do not include any English explanations or translations unless they are also present in the image.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        temperature: 0.1, // Low temperature for more accurate extraction
      }
    });

    return response.text || "No text could be extracted.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to process the image. Please try again.");
  }
}
