import {
  Bot,
  Mail,
  PauseCircle,
  PlayCircle,
  Shuffle,
  UserCheck,
} from 'lucide-react';
import { ConditionalNode } from '../_components/nodes/conditionl_node/conditional-node';
import { EndNode } from '../_components/nodes/end-node';
import { HumanApprovalNode } from '../_components/nodes/human-approval';
import { LLMNode } from '../_components/nodes/llm-node/llm-node';
import { MailNode } from '../_components/nodes/mail-node';
import { StartNode } from '../_components/nodes/start-node';

export const NODE_LIST = [
  {
    name: 'Start Node',
    tag: 'start_node',
    nodeComponent: <StartNode />,
    icon: <PlayCircle size={75} strokeWidth={1.5} />,
    node: {
      type: 'startNode',
      position: { x: 80, y: 100 },
      data: { label: 'Start Node' },
    },
  },
  {
    name: 'End Node',
    tag: 'end_node',
    nodeComponent: <EndNode />,
    icon: <PauseCircle size={75} strokeWidth={1.5} />,
    node: {
      type: 'endNode',
      position: { x: 180, y: 140 },
      data: { label: 'End Node' },
    },
  },
  {
    name: 'LLM Node',
    tag: 'llm_node',
    nodeComponent: <LLMNode />,
    icon: <Bot size={75} strokeWidth={1.5} />,
    node: {
      type: 'llmNode',
      position: { x: 160, y: 140 },
      data: { label: 'LLM Node' },
    },
  },
  {
    name: 'Mail Node',
    tag: 'mail_node',
    nodeComponent: <MailNode />,
    icon: <Mail size={75} strokeWidth={1.5} />,
    node: {
      type: 'mailNode',
      position: { x: 200, y: 160 },
      data: { label: 'Mail Node' },
    },
  },
  {
    name: 'Human Approval Node',
    tag: 'human_approval_node',
    nodeComponent: <HumanApprovalNode />,
    icon: <UserCheck size={75} strokeWidth={1.5} />,
    node: {
      type: 'humanApproval',
      position: { x: 120, y: 120 },
      data: { label: 'Human Approval Node' },
    },
  },
  {
    name: 'Conditional Node',
    tag: 'conditional_node',
    nodeComponent: <ConditionalNode  />,
    icon: <Shuffle size={75} strokeWidth={1.5} />,
    node: {
      type: 'conditionalNode',
      position: { x: 170, y: 140 },
      data: { label: 'Conditional Node' },
    },
  },
];
