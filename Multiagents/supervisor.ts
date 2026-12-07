import { State } from "./state.js";
import { z } from "zod";
import { ai } from "./google_genai.js";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { END } from "@langchain/langgraph";

const routingTool = {
    name: "routingTool",
    description: "Selecione o próximo estado",
    schema: z.object({
        next: z.enum(["financial_specialist", "scheduling_specialist", "comms_specialist", "END"])
    })
};

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "Você é o supervisor de um consultório. Tome a melhor ação para atender a necessidade do cliente, com base na conversa a seguir:" + 
        "Ao final de tudo, chame o especialista de comunicação para enviar um email para o cliente, depois termine"
    ],
    new MessagesPlaceholder("messages"),
    ["human",
        "Escolha o próximo estado: financial_specialist, scheduling_specialist, comms_specialist ou END. " +
        "Se um especialista já respondeu ao que o usuário pediu, escolha END. " +
        "Não chame o mesmo especialista duas vezes seguidas."]
]);

const aiWithTool = ai.bindTools([routingTool], {
    tool_choice: "routingTool"
});

export const supervisor = async (state: typeof State.State) => {
    console.log("Supervisor escolhendo o próximo");

    // Mostra o que o supervisor está vendo (para depurar)
    console.log(state.messages.map((m) => `[${m.name ?? m.getType()}] ${m.text}`));

    // Trava de segurança contra loop
    if (state.messages.length > 6) {
        console.log("Limite atingido, encerrando");
        return { nextNode: END };
    }

    const aiResponse = await prompt.pipe(aiWithTool).invoke({
        messages: state.messages
    });

    const escolha = aiResponse.tool_calls?.[0]?.args.next;

    if (!escolha || escolha === "END") {
        console.log("Supervisor terminou o chat");
        return { nextNode: END };
    }

    console.log(`Supervisor chamou ${escolha}`);
    return { nextNode: escolha };
};