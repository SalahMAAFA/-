import { GoogleGenAI } from "@google/genai";
import { GroundingMetadata } from '../types';

if (!process.env.API_KEY) {
    throw new Error("متغير البيئة API_KEY غير معين");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface InspirationResult {
    text: string;
    metadata?: GroundingMetadata;
}

export const getInspiration = async (prompt: string): Promise<InspirationResult> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the topic "${prompt}", generate 3 creative and engaging script ideas for a short social media video or reel. For each idea, provide a catchy title, a brief concept, and 2-3 key talking points. Make sure the ideas are relevant and up-to-date. Your response must be in Arabic.`,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });
        
        return {
            text: response.text,
            metadata: {
                groundingChunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [],
            }
        };
    } catch (error) {
        console.error("خطأ في جلب الإلهام:", error);
        throw new Error("فشل في الحصول على إلهام من واجهة برمجة تطبيقات Gemini.");
    }
};

export const quickEdit = async (text: string, editType: string): Promise<string> => {
    try {
        const prompt = `You are an expert Arabic script editor. ${editType} the following script:\n\n---\n${text}\n---`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        return response.text;
    } catch (error)
    {
        console.error("خطأ أثناء التعديل السريع:", error);
        throw new Error("فشل في إجراء تعديل سريع باستخدام واجهة برمجة تطبيقات Gemini.");
    }
};

export const deepDive = async (prompt: string): Promise<string> => {
    try {
        const fullPrompt = `${prompt}. Please provide the response in Arabic.`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: fullPrompt,
            config: {
                thinkingConfig: { thinkingBudget: 32768 },
            },
        });
        return response.text;
    } catch (error) {
        console.error("خطأ أثناء الكتابة المتعمقة:", error);
        throw new Error("فشل في إنشاء نص باستخدام واجهة برمجة تطبيقات Gemini.");
    }
};