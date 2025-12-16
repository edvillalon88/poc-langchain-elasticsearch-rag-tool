import { ChatDeepSeek } from "@langchain/deepseek";
import { createAgent, StructuredTool, SystemMessage, AIMessage, HumanMessage, BaseMessage } from "langchain";
import { retrieve } from "./retriever.js";
import { ConversationState } from "./types.js";
import { CrearLinkDetalleDeProductoTool } from "./tools/CrearLinkDetalleDeProductoTool.js"
const CrearLinkDetalleDeProductoToolObjeto = new CrearLinkDetalleDeProductoTool();
let state: ConversationState = { messages: [] };
const LLM_STUDIO_BASE_URL = "http://localhost:1234/v1";

const llm = new ChatDeepSeek({
  apiKey: "not-needed",
  model: "qwen2.5-3b-instruct",
  temperature: 0.3, 
  configuration: { baseURL: LLM_STUDIO_BASE_URL }
})

export async function rag(
  question: string
):Promise<{ question:string, context: string[] }> {
  const docs:any[] = await retrieve(question);
  return {
    question,
    context: docs.map(p => `
Producto:
- idProducto: ${p.idProducto}
- Precion: ${p.Precio}
- Nombre: ${p.descripcion}
- Marca: ${p.marca ?? "N/A"}
- Clasificación: ${p.clasificacion ?? "N/A"}
- Descripción: ${p.descripcionLarga ?? p.descripcion}
- Especificaciones: ${p.especificaciones}
`.trim())
  };
}

function shouldRetrieve(userMessage: string): boolean {
  return true; // en el POC siempre hacemos retrieve
}


const buildSystemPrompt = (context: string[]) => {
  const content = `

Reglas importantes:
- Responde preguntas usando SOLO el contexto.
- Si el usuario quiere comprar un producto o pide un link de compra,
  usa la herramienta "crear_detalle_producto_link".
- Si la respuesta no está en el contexto, responde exactamente: "No lo sé".
- Genera respuesta en lenguaje natural comprensibles para un niño
Contexto:
${context.map((c, i) => `[${i + 1}] ${c}`).join("\n")}
`;
  
  return new SystemMessage({ content });
};
  



export function reset(){
    state = { messages: [] };
}

// ⚠️ CÓDIGO CLAVE: Función principal que llama a las demás funciones
export async function runAgent(message:string) {

    const ragResponse = await rag(message);
    const agent = await createAgent({
    
      model: llm,      // Ahora se llama 'model' en lugar de 'llm' para mayor claridad.
      tools: [CrearLinkDetalleDeProductoToolObjeto]

    });
    

    const messages: BaseMessage[] = [
      buildSystemPrompt(ragResponse.context),
      ...state.messages,
      new HumanMessage(message),
    ];

    let resultTool = await agent.invoke({
        messages: messages,
    });

    const lastMessage = resultTool.messages.at(-1);

    if (lastMessage instanceof AIMessage) {
        state.messages.push(
            new HumanMessage(message),
            new AIMessage(lastMessage!.content)
        );
        return lastMessage!.content;
    }
    
    throw "No hay respuesta del agente"
}
