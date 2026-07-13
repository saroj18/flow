import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Trash } from 'lucide-react';

export const NodeWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <HoverCard openDelay={1000}>
      <HoverCardTrigger>{children}</HoverCardTrigger>
      <HoverCardContent side="top">
        {/* <Trash size={20} className='cursor-pointer' color='red'/> */}
      </HoverCardContent>
    </HoverCard>
  );
};
