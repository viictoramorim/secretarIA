import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { State } from "./state.js";
import { ai } from "./google_genai.js";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const payBill = new DynamicStructuredTool({
    name: "pay_bill",
    description: "Pagar a conta do usuário",
    schema: {},
    func: async () => {
        console.log("Pagando conta... ");
        return "Conta paga com sucesso!";
    }
})

const creatBill = new DynamicStructuredTool({
    name: "creat_bill",
    description: "Criar um novo Boleto para ser paga",
    schema: z.object({
        price: z.number()
    }),
    func: async () => {
        console.log("Gerando conta... ");
        return "Boleto geranda com sucesso!";
    }
})

const getBill = new DynamicStructuredTool({
    name: "get_bill",
    description: "pegar o valor da conta do usuário",
    schema: {},
    func: async () => {
        console.log("Buscando o valor da conta... ");
        return "Sua conta tem o valor de 500 reias!";
    }
})

const financialSpecialistAgent = createReactAgent({
    llm: ai,
    tools: [payBill, getBill, creatBill],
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
            content: "Financial specialist: " + resposta
        })]
    };
};