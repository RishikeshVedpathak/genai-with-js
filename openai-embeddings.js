import 'dotenv/config';
import { OpenAI } from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function init() {
  const result = await client.embeddings.create({
    model: 'text-embedding-3-large',
    input: 'Hi, my name is Rishi Vedpathak, I am a software engineer and I love to code. How are you?',
    encoding_format: 'float',
  });

  console.log(result.data[0].embedding.length);
}

init();