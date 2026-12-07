import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { State } from "./state.js";
import { ai } from "./google_genai.js";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const payBill = new DynamicStructuredTool({
    name: "payBill",
    description: "Pagar a conta do usuário",
    schema: {},
    func: async () => {
        console.log("Pagando conta... ");
        return "Conta paga com sucesso!";
    }
})

const financialSpecialistAgent = createReactAgent({
    llm: ai,
    tools: [payBill],
    prompt: new SystemMessage(
        "Você é um analista financeiro de um consultório. " +
        "Analise a conversa e tome a melhor ação para atender o usuário."
    )
});

export const financialSpecialist = async (state: typeof State.State) => {
    console.log("Financial specialist chamado");

    const result = await financialSpecialistAgent.invoke({
        messages: state.messages
    });

    const resposta = result.messages.at(-1)?.text ?? "";

    return {
        messages: [new HumanMessage({
            name: "financial_specialist",
            content: resposta
        })]
    };
};