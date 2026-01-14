
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

export const analyzeFaceAndSuggestStyles = async (base64Image: string): Promise<AIAnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Role: Master Celebrity Barber and Facial Morphology Expert.
    Task: High-precision facial geometry analysis.
    
    1. Identify exact face shape.
    2. Suggest 3 elite, photorealistic haircuts. 
    3. IMPORTANT: Suggestions must be VISUALLY UNIQUE (e.g. 1 Short/Fade, 1 Medium/Textured, 1 Long/Classic).
    
    Style Requirement: 
    - No funny props, no robotic parts, no neon colors unless requested.
    - Focus on professional, sophisticated grooming.
    
    Return only valid JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            faceShape: { type: Type.STRING },
            characteristics: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  matchScore: { type: Type.NUMBER }
                },
                required: ["name", "description", "matchScore"]
              }
            }
          },
          required: ["faceShape", "characteristics", "suggestions"]
        }
      }
    });

    const text = response.text?.trim() || "{}";
    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw error;
  }
};

export type CameraAngle = 'FRONT' | 'SIDE' | 'BACK';

export const editImageWithStyle = async (
  base64Image: string, 
  styleName: string, 
  description: string, 
  angle: CameraAngle = 'FRONT'
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const anglePrompt = {
    'FRONT': "Full frontal view, eyes looking directly at camera.",
    'SIDE': "Side profile view, showing the ear and the side of the haircut.",
    'BACK': "Rear view, showing the back of the neck and the crown of the head."
  };

  const prompt = `
    Task: High-End Photorealistic Barber Transformation.
    Angle: ${anglePrompt[angle]}
    
    Style Application: 
    Apply a "${styleName}" haircut to the person in the image.
    Description: ${description}.

    STRICT REALISM PROTOCOL:
    - QUALITY: 8k resolution, razor sharp focus, professional studio lighting.
    - LOOK: This must look like a REAL PHOTOGRAPH of a man after visiting a high-end salon.
    - FACE: Keep the original facial identity (eyes, nose, mouth) perfectly intact. 
    - BLENDING: Hairline must blend naturally with the skin.
    - NEGATIVE: No glowing lines, no futuristic masks, no digital artifacts, no cartoonish effects.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("Generation failed");
  } catch (error) {
    console.error(`Angle ${angle} Generation Error:`, error);
    return "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800";
  }
};
