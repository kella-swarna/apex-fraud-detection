"use client";

import React, { useCallback, useMemo } from "react";
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  MarkerType,
  useReactFlow
} from "reactflow";
import "reactflow/dist/style.css";
import { X, ArrowLeft } from "lucide-react";
import { mockAccounts, mockEdges } from "@/data/mockAccounts";
import { useApexStore } from "@/store/apexStore";
import { useRouter } from "next/navigation";

const initialNodes = mockAccounts.map((acc, i) => ({
  id: acc.id,
  type: 'default',
  data: { ...acc },
  position: { x: (i % 6) * 200, y: Math.floor(i / 6) * 150 },
  style: {
    background: acc.riskLevel === "flagged" ? "#B91C1C" : 
                acc.riskLevel === "suspicious" ? "#B45309" : 
                acc.riskLevel === "clean" ? "#15803D" : "#64748B",
    color: "#fff",
    borderRadius: "50%",
    width: Math.min(80, 40 + (acc.transactionCount / 5)),
    height: Math.min(80, 40 + (acc.transactionCount / 5)),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '8px',
    border: 'none',
    fontWeight: 'bold',
  },
}));

const initialEdges = mockEdges.map(edge => ({
  ...edge,
  type: 'smoothstep',
  animated: edge.animated,
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#CBD5E1',
  },
  style: { stroke: '#CBD5E1' }
}));

export default function NetworkGraph() {
  const { selectedNode, setSelectedNode, selectedTransaction } = useApexStore();
  const { setCenter } = useReactFlow();
  const router = useRouter();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isFocused, setIsFocused] = React.useState(false);

  // Filter logic for neighborhood view
  React.useEffect(() => {
    if (selectedNode) {
      setIsFocused(true);
      // Find direct neighbors
      const connectedNodeIds = new Set<string>([selectedNode.id]);
      mockEdges.forEach(edge => {
        if (edge.source === selectedNode.id) connectedNodeIds.add(edge.target);
        if (edge.target === selectedNode.id) connectedNodeIds.add(edge.source);
      });

      const filteredNodes = initialNodes.filter(n => connectedNodeIds.has(n.id));
      const filteredEdges = initialEdges.filter(e => 
        connectedNodeIds.has(e.source) && connectedNodeIds.has(e.target)
      );

      setNodes(filteredNodes);
      setEdges(filteredEdges);

      const node = filteredNodes.find(n => n.id === selectedNode.id);
      if (node) {
        setCenter(node.position.x + 40, node.position.y + 40, { zoom: 1.5, duration: 800 });
      }
    } else {
      setIsFocused(false);
      setNodes(initialNodes);
      setEdges(initialEdges);
    }
  }, [selectedNode, setCenter, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = (_: any, node: any) => {
    setSelectedNode(node.data);
  };

  return (
    <div className="w-full h-full bg-white rounded-lg border border-[#E2E6EA] relative overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        fitView
        minZoom={0.3}
        maxZoom={2}
      >
        <Background color="#E2E6EA" gap={20} />
        <Controls />
        <MiniMap 
          nodeColor={(n) => {
            if (n.style?.background) return n.style.background as string;
            return "#eee";
          }} 
        />
      </ReactFlow>

      {/* Focus Mode Indicator */}
      {isFocused && (
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {selectedTransaction && (
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 rounded-lg shadow-lg">
              <p className="text-[9px] text-[#1E3A8A] font-bold uppercase mb-0.5">Investigating Context</p>
              <p className="text-xs text-[#1E40AF] font-medium">
                Triggered by TXN: <span className="font-mono font-bold">{selectedTransaction.id}</span>
              </p>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="bg-[#1D4ED8] text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-lg flex items-center gap-2 animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              FOCUS MODE: {selectedNode?.id}
            </div>
            <button 
              onClick={() => setSelectedNode(null)}
              className="bg-white border border-[#E2E6EA] text-[#64748B] px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm hover:bg-gray-50 flex items-center gap-2 transition-all"
            >
              <X size={12} /> Reset to Full Network
            </button>
            <button 
              onClick={() => router.push('/dashboard')}
              className="bg-white border border-[#BFDBFE] text-[#1D4ED8] px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm hover:bg-[#DBEAFE] flex items-center gap-2 transition-all"
            >
              <ArrowLeft size={12} /> Back to Investigation
            </button>
          </div>
        </div>
      )}

      {/* Legend Overlay */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg border border-[#E2E6EA] shadow-sm z-10 pointer-events-none">
        <h4 className="text-[10px] font-bold text-[#64748B] uppercase mb-2">Node Risk Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#B91C1C]" />
            <span className="text-[10px] font-medium">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#B45309]" />
            <span className="text-[10px] font-medium">Suspicious</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#15803D]" />
            <span className="text-[10px] font-medium">Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#64748B]" />
            <span className="text-[10px] font-medium">Unknown</span>
          </div>
        </div>
      </div>
    </div>
  );
}
