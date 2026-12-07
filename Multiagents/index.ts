import { StateGraph, START, END } from "@langchain/langgraph";
import { HumanMessage } from "@langchain/core/messages";
import fs from "fs";
import { State } from "./state.js";
import { supervisor } from "./supervisor.js";
import { financialSpecialist } from "./financial_specialist.js";
import { schedulingSpecialist } from "./scheduling_specialist.js";
import { commsSpecialist } from "./comms_specialist.js";

const graph = new StateGraph(State)
    .addNode("supervisor", supervisor)
    .addNode("financial_specialist", financialSpecialist)
    .addNode("scheduling_specialist", schedulingSpecialist)
    .addNode("comms_specialist", commsSpecialist)
    .addEdge(START, "supervisor")
    .addConditionalEdges(
        "supervisor",
        (state: typeof State.State) => state.nextNode,
        ["financial_specialist", "scheduling_specialist", "comms_specialist", END]
    )
    .addEdge("financial_specialist", "supervisor")
    .addEdge("scheduling_specialist", "supervisor")
    .addEdge("comms_specialist", "supervisor")
    .compile();

const result = await graph.invoke({
    messages: [new HumanMessage("olá, quero marcar uma consulta")]
});

console.log(result);

const drawableGraph = await graph.getGraphAsync();
const graphImage = await drawableGraph.drawMermaidPng();
fs.writeFileSync("./graph.png", new Uint8Array(await graphImage.arrayBuffer()));