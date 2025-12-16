import readline from "readline-sync";
import { runAgent, reset } from "./agent.js";

// Permite pasar la pregunta por CLI:
// node --loader ts-node/esm src/index.ts "¿Qué es RAG?"
const question = process.argv.slice(2).join(" ") || 
  "¿Qué es RAG?";

const reserveWords = [
    "exit", "reset"
]

async function main() {

    while (true) {
        const userInput = readline.question("\n Tu: ");

        if (userInput.toLowerCase() === "exit") {
            console.log("👋 Conversación finalizada");
            break;
        }

        if (userInput.toLowerCase() === "reset") {
            reset();
            console.log("🔄 Conversación reiniciada");
            continue;
        }

        try {
            if(!reserveWords.includes(userInput)){
                const answer = await runAgent(userInput);
                console.log(`🤖 Agente: ${answer}`);
            }
            
        } catch (err) {
            console.error("❌ Error:", err);
        }
    }


  try {
    const answer = await runAgent(question);

    console.log("✅ Respuesta del agente:\n");
    console.log(answer);
  } catch (error) {
    console.error("❌ Error ejecutando el agente:");
    console.error(error);
  }
}

main();
