import { GoogleGenAI } from "@google/genai";
import { allFunctions as calendarFunctions } from "./tools/calendar.js";
import { allFunctions as emailFunctions } from "./tools/email.js";


const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY });

const allFunctions = calendarFunctions.concat(emailFunctions);

const contents = [
    {
        role: "user",
        parts: [{ text: "Escreve uma mensagem de parabéns para a minha mãe" }]
    }
];

const hoje = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Fortaleza"
});

const config = {
    tools: [{ functionDeclarations: allFunctions }]
};

var response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: contents,
    config : {
        tools: [
            {
                functionDeclarations: allFunctions
            }
        ]
    }
});

contents.push(response.candidates[0].content);

/*contents.push({
role: "user",
parts: [{
    functionResponse: {
        //name: "getTodayDate",
        response: { result: "2025-04-01" }
        }
    }]
})*/

/*response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: contents,
    config,
});*/

console.log(response.text);
