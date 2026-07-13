export async function executeWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
  opts: RunOptions = {},
  stopIfEmptyTriggerProviders: string[] = []
): Promise {
  const ordered = topologicallySorted(nodes, edges);

  const context: ExecutionContext = {};
  const steps: WorkflowExecutionStep[] = [];
  let stop = false;

  const stopExecution = (reason?: string) => {
    stop = true;
    if (reason) {
      console.log('Workflow execution stopped:', reason);
    }
  };

  for (const node of ordered) {
    if (stop) {
      break;
    }

    const { id: nodeId, data: nodeData } = node;
    const stepNumber = nodeData.stepNumber;
    let result: any = null;
    let status: 'success' | 'failed' = 'success';
    let errorReason: string | null = null;

    try {
      const delta = await nodeExecutor(node, context);
      Object.assign(context, delta);
      // TODO: add logs for this node execution
    } catch (error: any) {
      status = 'failed';
      errorReason = error.message || String(error);
      steps.push({
        nodeId,
        level: nodeData.level,
        result: null,
        status,
        errorReason,
        stepNumber,
      });
      break; // Stop execution on error
    }

    steps.push({
      nodeId,
      level: nodeData.level,
      result,
      status,
      errorReason,
      stepNumber,
    });
  }

  return { ok: !stop, steps };
}
