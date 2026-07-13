import { Handle, Position } from '@xyflow/react';
import { Shuffle } from 'lucide-react';
import { useState } from 'react';
import { ToolDialog } from './_components/tool-dialog';
import { ConditionalNodeEditDrawer } from './_components/edit-drawer';

export const ConditionalNode = () => {
  const [open, setOpen] = useState(false);
  const [toolState, setToolState] = useState(false);

  return (
    <div
      onDoubleClick={() => setOpen(true)}
      onContextMenu={() => setToolState(true)}
      className="flex flex-col items-center gap-1"
    >
      <Handle type="target" position={Position.Top} />

      <div className="border-2 rounded-md bg-muted px-3 py-2 flex flex-col items-center gap-1">
        <Shuffle size={28} strokeWidth={1.5} />
        <p className="text-xs font-medium text-center">Conditional Node</p>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="true"
        style={{ left: '30%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
        style={{ left: '70%' }}
      />
      <ToolDialog open={toolState} onOpenChange={setToolState} />
      <ConditionalNodeEditDrawer open={open} setOpen={setOpen} />
    </div>
  );
};
