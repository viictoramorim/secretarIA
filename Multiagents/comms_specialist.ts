import { HumanMessage } from "@langchain/core/messages";
import { State } from "./state.js";

export const commsSpecialist = (state: typeof State.State) => {
    console.log("Comms specialist chamado");
    return {
        messages: [new HumanMessage("Olá da IA")],
    };
}