import { LLMNode } from '@/app/admin/workflow/[id]/_components/nodes/llm-node/task';
import { GRAPH_JSON } from '@/constant';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ChatGroq } from '@langchain/groq';
import {
  END,
  interrupt,
  MemorySaver,
  START,
  StateGraph,
} from '@langchain/langgraph';
import z, { keyof } from 'zod';

const MAPPER: Record<any, any> = {
  researcher: LLMNode.run,
  analyst: LLMNode.run,
  //   htl: () => {
  //     return () => {
  //       return interrupt({
  //         name: 'saroj',
  //         msg: 'do you agree?',
  //       });
  //     };
  //   },
};


const stateSchema = z.object({
  prompt: z.string(),
  answer: z.string(),
});

export const POST = async (req: Request) => {
  const stateGraph = new StateGraph(stateSchema);
  for (const [id, node] of Object.entries(GRAPH_JSON.nodes)) {
    // console.log(`Node ID: ${node.id}, Label: ${node.label}`);
    stateGraph.addNode(
      node.id,
      MAPPER[node.id](node.system_prompt, stateSchema)
    );
  }
  //   Object.entries(GRAPH_JSON.nodes).forEach(async ([id, node]) => {
  //     // console.log(`Node ID: ${node.id}, Label: ${node.label}`);
  //     stateGraph.addNode(
  //       node.id,
  //       MAPPER[node.id](node.system_prompt, stateSchema)
  //     );
  //   });

  for (const [index, edge] of Object.entries(GRAPH_JSON.edges)) {
    // console.log(`Edge from: ${edge.from}, to: ${edge.to}`);
    if (edge.from === 'START') {
      stateGraph.addEdge(START, edge.to as any);
      continue;
    } else if (edge.to === 'END') {
      stateGraph.addEdge(edge.from as any, END);
      continue;
    } else {
      stateGraph.addEdge(edge.from as any, edge.to as any);
    }
  }

  const app = stateGraph.compile({ checkpointer: new MemorySaver() });

  const config = { configurable: { thread_id: '1' } };
  const result = await app.invoke({ prompt: 'answer this' }, config);

  if ((result as any)?.__interrupt__) {
    return new Response(
      JSON.stringify({ result: (result as any)?.__interrupt__[0].value }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
  console.log('Raw Result:', result);
  console.log('Final Result:', result.answer);
  return new Response(JSON.stringify({ result: result.answer }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
