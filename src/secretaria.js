import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY });

const hoje = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Fortaleza"
});

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    config: {
        systemInstruction: `Você é uma secretária virtual. Hoje é ${hoje}.`
    },
    contents: [
        {
            role: "user",
            parts: [{ text: "que dia é hoje?" }]
        }
    ]
});

console.log(response.text);