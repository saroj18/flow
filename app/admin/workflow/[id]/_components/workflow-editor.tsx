'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  ColorMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useTheme } from 'next-themes';
import { ComponentDrawer } from './component-drawer';
import { Play, Plus } from 'lucide-react';
import { StartNode } from './nodes/start-node';
import { HumanApprovalNode } from './nodes/human-approval';
import { LLMNode } from './nodes/llm-node/llm-node';
import { ConditionalNode } from './nodes/conditionl_node/conditional-node';
import { EndNode } from './nodes/end-node';
import { MailNode } from './nodes/mail-node';
import { useNodeStore } from '@/store/useNodeStore';

export const WorkFlowEditor = () => {
  const {
    nodes,
    setNodes,
    edges,
    setEdges,
    connect,
    setSelectedNode,
    selectedNode,
  } = useNodeStore((state) => state);
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();
  const nodeTypes = {
    startNode: StartNode,
    humanApproval: HumanApprovalNode,
    llmNode: LLMNode,
    conditionalNode: ConditionalNode,
    endNode: EndNode,
    mailNode: MailNode,
  };

  const onNodesChange = useCallback((changes: any) => {
    console.log(changes);

    setNodes(changes);
  }, []);
  const onEdgesChange = useCallback((changes: any) => {
    setEdges(changes);
  }, []);
  const onConnect = useCallback((params: any) => {
    connect(params);
  }, []);

  const contextHandler = useCallback((event: any, node: any) => {
    console.log('context menu', event, node);
    event.preventDefault();
    setSelectedNode(node.id);
  }, []);

  const doubleClickHandler = useCallback((event: any) => {
    console.log('double click', event);
  }, []);

  const clickHandler = () => {
    console.log('latest_node', nodes);
  };

  useEffect(() => {
    const selectedNode = nodes.find((change: any) => change.selected == true);
    setSelectedNode(selectedNode ? selectedNode.id : null);
  }, [nodes]);

  console.log('selectedNode', selectedNode, nodes);

  return (
    <ReactFlowProvider>
      <div className="h-full w-full relative ">
        <ComponentDrawer open={open} setOpen={setOpen} />
        <div className="absolute left-[95%] top-6  max-h-full  z-10 ">
          <div
            onClick={() => setOpen(true)}
            className="border border-gray-500 rounded-sm p-2 cursor-pointer w-fit   bg-transparent "
          >
            <Plus color="white" />
          </div>
          <div
            onClick={clickHandler}
            className="border border-gray-500 rounded-sm p-2 cursor-pointer w-fit bg-transparent mt-4 "
          >
            <Play color="white" />
          </div>
        </div>

        <ReactFlow
          suppressHydrationWarning
          colorMode={theme as ColorMode}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          onNodeContextMenu={contextHandler}
          onDoubleClick={doubleClickHandler}
          onClick={clickHandler}
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
            markerEnd: {
              type: 'arrowclosed',
            },
          }}
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  );
};
