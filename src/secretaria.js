import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY });

const contents = [
    {
        role: "user",
        parts: [{ text: "que dia é hoje?" }]
    }
];

const hoje = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Fortaleza"
});

var response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: contents,
    config : {
        tools: [
            {
                functionDeclarations: [
                    {name: "getTodayDate", description: "retorna a data de hje no formato yyyy-mm-dd"},
                ]
            }
        ]
    }
});

contents.push(response.candidates[0].content);

contents.push({
    role: "user",
    parts: [{
        functionResponse: {
            name: "getTodayDate",
            response: { result: "2025-04-01" }
        }
    }]

})

response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: contents,
});

console.log(response.text);
