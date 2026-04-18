import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from 'dotenv'

dotenv.config()

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY
});



export async function testAi(){
    const data = await model.invoke("What is the capital of India")
    console.log(data.content)
}