import { addEdge, applyEdgeChanges, applyNodeChanges } from '@xyflow/react';
import { create } from 'zustand';

type NodeType = {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: { label: string };
};

type NodeState = {
  nodes: NodeType[];
  edges: { id: string; source: string; target: string }[];
  setNodes: (changes: any) => void;
  setEdges: (changes: any) => void;
  connect: (param: any) => void;
  addNode: (node: any) => void;
  removeNode: (id: string) => void;
  selectedNode: string | null;
  setSelectedNode: (id: string | null) => void;
  editNode: (id: string, newData: Record<string, any>) => void;
  removeEdge: (id: string) => void;
};

export const useNodeStore = create<NodeState>((set) => ({
  nodes: [],
  edges: [],
  setNodes: (changes: any) =>
    set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) })),
  setEdges: (changes: any) =>
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),
  connect: (param: any) => {
    set((state) => ({ edges: addEdge(param, state.edges) }));
  },
  addNode: (node: any) =>
    set((state) => ({
      nodes: [...state.nodes, { ...node }],
    })),
  removeNode: (id: string) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
    })),
  selectedNode: null,
  setSelectedNode: (id: string | null) =>
    set((state) => ({ selectedNode: id })),
  editNode: (id: string, newData: Record<string, any>) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, ...newData } : node
      ),
    })),
  removeEdge: (id: string) =>
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== id),
    })),
}));
