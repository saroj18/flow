import { Handle, Position } from '@xyflow/react';
import { PauseCircle } from 'lucide-react';
import { ToolDialog } from './conditionl_node/_components/tool-dialog';
import { useState } from 'react';

export const EndNode = () => {
  const [open, setOpen] = useState(false);
  const [toolState, setToolState] = useState(false);
  return (
    <div
      onDoubleClick={() => setOpen(true)}
      onContextMenu={() => setToolState(true)}
      className="flex flex-col items-center"
    >
      <Handle type="target" position={Position.Top} />

      <div className="border-2 rounded-full bg-muted px-3 py-3 flex items-center justify-center">
        <PauseCircle size={32} strokeWidth={1.5} />
      </div>
      <ToolDialog open={toolState} onOpenChange={setToolState} />
    </div>
  );
};
