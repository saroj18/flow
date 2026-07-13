import { Handle, Position } from '@xyflow/react';
import { Bot } from 'lucide-react';
import { useState } from 'react';
import { ToolDialog } from '../conditionl_node/_components/tool-dialog';
import { LLMNodeEditDrawer } from './_components/edit-drawer';
import { LLMNodeToolDialog } from './_components/tool-dialog';

export const LLMNode = ({ data }: { data?: {label: string,systemPrompt:string} }) => {
  console.log('LLMdata', data);
  const [open, setOpen] = useState(false);
  const [toolState, setToolState] = useState(false);
  return (
    <div
      onDoubleClick={() => setOpen(true)}
      onContextMenu={() => setToolState(true)}
      className="flex flex-col items-center gap-1"
    >
      <Handle type="target" position={Position.Top} />

      <div className="border-2 rounded-md bg-muted px-3 py-2 flex flex-col items-center gap-1 ">
        <Bot size={28} strokeWidth={1.5} />
        <p className="text-xs font-medium text-center">{data?.label || 'LLM'}</p>
      </div>

      <Handle type="source" position={Position.Bottom} />
      <LLMNodeEditDrawer open={open} setOpen={setOpen} nodeInfo={data} />
      <LLMNodeToolDialog open={toolState} onOpenChange={setToolState} />
    </div>
  );
};
