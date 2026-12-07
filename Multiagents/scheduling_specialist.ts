import { HumanMessage } from "@langchain/core/messages";
import { State } from "./state.js";

export const schedulingSpecialist = (state: typeof State.State) => {
    console.log("Scheduling specialist chamado");
    return {
        messages: [new HumanMessage("Olá da IA")],
    };
}