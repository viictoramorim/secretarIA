import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { State } from "./state.js";
import { ai } from "./google_genai.js";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const scheduleAppointment = new DynamicStructuredTool({
    name: "schedule_appointment",
    description: "Marca uma nova consulta",
    schema: {},
    func: async () => {
        console.log("Marcando consutla... ");
        return "Consulta marcada com sucesso!";
    }
})

const rescheduleAppointment = new DynamicStructuredTool({
    name: "reschedule_appointment",
    description: "Remarca uma consulta",
    schema: z.object({
        price: z.number()
    }),
    func: async () => {
        console.log("Remarcando consutla... ");
        return "Consulta remarcando com sucesso!";
    }
})

const cancelAppointment = new DynamicStructuredTool({
    name: "cancel_appointment",
    description: "Cancele uma consulta",
    schema: {},
    func: async () => {
        console.log("Cancelando consulta... ");
        return "Consulta cancelada com sucesso!";
    }
})

const schedulingSpecialistAgent = createReactAgent({
    llm: ai,
    tools: [scheduleAppointment, rescheduleAppointment, cancelAppointment],
    prompt: new SystemMessage(
        "Você é um analista secretario de um consultório. Responsavel por organizar a agenda " +
        "Você não precisa de nenhuma informação adicional para agendar uma consulta ou alterá-las. Não pergunte ao usuário" +
        "Analise a conversa e tome a melhor ação para atender o usuário."
    )
});

export const schedulingSpecialist  = async (state: typeof State.State) => {
    console.log("Scheduling specialist chamado");

    const result = await schedulingSpecialistAgent.invoke({
        messages: state.messages
    });

    const resposta = result.messages.at(-1)?.text ?? "";

    return {
        messages: [new HumanMessage({
            content: "Scheduling specialist: " + resposta
        })]
    };
};