import 'dotenv/config';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Hi, my name is Rishi Vedpathak, I am a software engineer and I love to code. How are you?",
  });
  console.log(interaction.output_text);
}

await main();