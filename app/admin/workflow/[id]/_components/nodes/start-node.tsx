import { Handle, Position } from '@xyflow/react';
import { PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { ToolDialog } from './conditionl_node/_components/tool-dialog';

export const StartNode = () => {
  const [open, setOpen] = useState(false);
  const [toolState, setToolState] = useState(false);
  return (
    <div
      onDoubleClick={() => setOpen(true)}
      onContextMenu={() => setToolState(true)}
      className="flex flex-col items-center"
    >
      <div className="border-2 rounded-full bg-muted px-3 py-3 flex items-center justify-center">
        <PlayCircle size={32} strokeWidth={1.5} />
      </div>

      <Handle type="source" position={Position.Bottom} />
      <ToolDialog open={toolState} onOpenChange={setToolState} />
    </div>
  );
};
