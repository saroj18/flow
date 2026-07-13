import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useNodeStore } from '@/store/useNodeStore';
import { Pen, Trash } from 'lucide-react';

export function ToolDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { removeNode, selectedNode } = useNodeStore((state) => state);
  const deleteHandler = () => {
    removeNode(selectedNode!);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <form>
        <DialogContent className=" w-fit">
          <DialogHeader>
            <DialogTitle>Node Actions</DialogTitle>
            <DialogDescription>
              Choose an action to perform on this node.
            </DialogDescription>
          </DialogHeader>

          <div
            onClick={deleteHandler}
            className="flex items-center gap-2 p-2 cursor-pointer hover:bg-muted rounded-md font-semibold"
          >
            <Trash />
            <p>Delete Node</p>
          </div>
          <div className="flex items-center gap-2 p-2 cursor-pointer hover:bg-muted rounded-md font-semibold">
            <Pen />
            <p>Edit Node</p>
          </div>
        </DialogContent>
      </form>
    </Dialog>
  );
}
