import { Node } from '@/types/node';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ChatGroq } from '@langchain/groq';
import { ChatOpenAI } from '@langchain/openai';

export const model = new ChatGroq({
  model: process.env.MODEL,
  temperature: 0,
  apiKey: process.env.KEY,
});

export class LLMNode extends Node {
  public static run(input: any): any {
    // console.log('LLMNode received input:', input);
    return async (state: any) => {
      console.log('demonnn', input);
      const result = await model.invoke(`${input} ${state.prompt}`);
      console.log('LLMNode Result:', result);
      return { answer: result.content };
    };
  }
}
