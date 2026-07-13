import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  SettingsIcon,
  Smile,
  User,
} from 'lucide-react';

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { Input } from '@/components/ui/input';
import { NODE_LIST } from '../constant/node-list';
import { useNodeStore } from '@/store/useNodeStore';

export function ComponentSearch({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { addNode } = useNodeStore((state) => state);
  const clickHandler = (node: any) => {
    setOpen(false);
    addNode({
      ...node,
      id: `${node.type}_${Math.random()}`,
      data: { value: '33' },
    });
  };
  return (
    <div>
      <Input
        placeholder="Search nodes..."
        className="h-12 rounded-sm mb-6 mt-2"
      />
      <div className="flex flex-col gap-y-2">
        {NODE_LIST.map((node, index) => {
          return (
            <div
              key={index}
              onClick={() => clickHandler(node.node)}
              className="flex items-center gap-x-4 p-2 rounded-md cursor-pointer hover:bg-card border"
            >
              {node.icon}
              <div>
                <p className="font-semibold">{node.name}</p>
                <p className="text-sm text-gray-500">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Obcaecati, saepe.
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
