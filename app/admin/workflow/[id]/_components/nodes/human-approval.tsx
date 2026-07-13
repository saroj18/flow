import { Handle, Position } from '@xyflow/react';
import { UserCheck } from 'lucide-react';
import { useState } from 'react';
import { ToolDialog } from './conditionl_node/_components/tool-dialog';

export const HumanApprovalNode = ({ data }: { data?: any }) => {
  console.log('data', data);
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
        <UserCheck size={28} strokeWidth={1.5} />
        <p className="text-xs font-medium text-center">Approval</p>
      </div>

      <Handle type="source" position={Position.Bottom} />
      <ToolDialog open={toolState} onOpenChange={setToolState} />
    </div>
  );
};
