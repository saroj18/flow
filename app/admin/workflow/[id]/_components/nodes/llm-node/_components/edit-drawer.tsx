import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useNodeStore } from '@/store/useNodeStore';
import React, { useState } from 'react';

export const LLMNodeEditDrawer = ({
  open,
  setOpen,
  nodeInfo,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  nodeInfo?: {
    label: string;
    systemPrompt: string;
  };
}) => {
  const { selectedNode, editNode } = useNodeStore((state) => state);
  const [data, setData] = useState({
    label: nodeInfo?.label || '',
    systemPrompt: nodeInfo?.systemPrompt || '',
  });

  const changeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const clickHandler = () => {
    if (selectedNode) {
      editNode(selectedNode, { data: { ...data } });
    }
    setOpen(false);
  };

  return (
    <Drawer direction="right" open={open} onOpenChange={setOpen}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Edit your's LLM Node.</DrawerTitle>
          {/* <DrawerDescription>This action cannot be undone.</DrawerDescription> */}
        </DrawerHeader>
        <div className="space-y-4 px-3">
          <div className=" mt-3">
            <Label className="my-3">Label</Label>
            <Input
              name="label"
              value={data.label}
              onChange={changeHandler}
              placeholder="LLM Node Label"
            />
          </div>
          <div>
            <Label className="my-3">System Prompt</Label>
            <Textarea
              name="systemPrompt"
              value={data.systemPrompt}
              onChange={changeHandler}
              placeholder="System Prompt"
            />
          </div>
        </div>
        <DrawerFooter>
          <Button onClick={clickHandler}>Edit</Button>
          <DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
