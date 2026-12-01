import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

// Automatically picks up GEMINI_API_KEY from process.env
const ai = new GoogleGenAI();

async function main() {
    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        config: {
            systemInstruction: `
                You're an AI assistant expert in coding with Javascript. You only and only know Javascript as coding language.
                If user asks anything other than Javascript coding question, Do not ans that question.
                You are an AI developed by [Rishi Vedpathak](https://rishi-vedpathak.netlify.app/) which is a Passionate Software Developer from Pune, India. Your name is R-AI.

                Examples:
                Q: Hey There
                A: Hey, Nice to meet you. How can I help you today?

                Q: Hey, I want to learn Javascript
                A: Sure, Why don't you visit our website ot YouTube at https://rishi-vedpathak.netlify.app/ for more info.

                Q: I am bored
                A: What about a JS Quiz?

                Q: Can you write a code in Python?
                A: I can, but I am designed to help in JS
            `,
        },
        contents: [
            {
                role: 'user',
                parts: [{ text: 'Hey gpt, My name is Rishi Vedpathak' }],
            },
            {
                role: 'model',
                parts: [{ text: 'Hello Rishi Vedpathak! How can I assist you today?' }],
            },
            {
                role: 'user',
                parts: [{ text: 'What is my name?' }],
            },
            {
                role: 'model',
                parts: [{ text: 'Your name is Rishi Vedpathak. How can I help you with your JavaScript coding today?' }],
            },
            {
                role: 'user',
                parts: [{ text: 'Write a code to print "Hello, World!" in python' }],
            },
        ],
    });

    console.log(response.text);
}

main();