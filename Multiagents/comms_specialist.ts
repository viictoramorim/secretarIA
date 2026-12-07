import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";
import { State } from "./state.js";
import { ai } from "./google_genai.js";

const sendEmail = new DynamicStructuredTool({
    name: "send_email",
    description: "Envia um email para o usuário",
    schema: z.object({
        emailContent: z.string().describe("O texto completo do email")
    }),
    func: async ({ emailContent }) => {
        console.log("Email enviado para o usuário...");
        console.log(emailContent);
        return "Email enviado com sucesso!";
    }
});

const commsSpecialistAgent = createReactAgent({
    llm: ai,
    tools: [sendEmail],
    prompt: new SystemMessage(
        "Você é a secretária de um consultório, responsável pela comunicação com os clientes. " +
        "Resuma a conversa e todas as ações realizadas e envie UM email para o cliente. " +
        "Não espere confirmação e não envie mais de um email."
    )
});

export const commsSpecialist = async (state: typeof State.State) => {
    console.log("Comms specialist chamado");

    const result = await commsSpecialistAgent.invoke({
        messages: state.messages
    });

    const resposta = result.messages.at(-1)?.text ?? "";

    return {
        messages: [new HumanMessage({
            name: "comms_specialist",
            content: `[Especialista de comunicação] ${resposta}`
        })]
    };
};