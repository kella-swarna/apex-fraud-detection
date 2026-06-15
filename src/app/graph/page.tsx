"use client";

import React from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import NetworkGraph from "@/components/graph/NetworkGraph";
import NodeDetailDrawer from "@/components/graph/NodeDetailDrawer";
import { ReactFlowProvider } from "reactflow";

export default function GraphPage() {
  return (
    <PageWrapper title="Network Intelligence">
      <div className="flex flex-col h-[calc(100vh-160px)]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-[#1A202C]">Mule Ring Analysis</h2>
            <p className="text-xs text-[#64748B]">Visualize account relationships and money laundering clusters</p>
          </div>
          
          <div className="flex gap-2">
            <div className="flex bg-white border border-[#E2E6EA] rounded p-1">
              <button className="px-3 py-1.5 text-[10px] font-bold bg-[#1C2B3A] text-white rounded">ALL</button>
              <button className="px-3 py-1.5 text-[10px] font-bold text-[#64748B] hover:bg-gray-50 rounded">FLAGGED</button>
              <button className="px-3 py-1.5 text-[10px] font-bold text-[#64748B] hover:bg-gray-50 rounded">SUSPICIOUS</button>
            </div>
            
            <select className="bg-white border border-[#E2E6EA] rounded px-3 py-1.5 text-[10px] font-bold">
              <option>LAST 7 DAYS</option>
              <option>LAST 30 DAYS</option>
              <option>ALL TIME</option>
            </select>
          </div>
        </div>

        <div className="flex-1 relative">
          <ReactFlowProvider>
            <NetworkGraph />
            <NodeDetailDrawer />
          </ReactFlowProvider>
        </div>
      </div>
    </PageWrapper>
  );
}
