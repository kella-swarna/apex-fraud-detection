"use client";

import React from "react";
import { useApexStore } from "@/store/apexStore";
import { X, TrendingUp, Calendar, Link2, ExternalLink } from "lucide-react";
import { clsx } from "clsx";
import { useRouter } from "next/navigation";

export default function NodeDetailDrawer() {
  const { selectedNode, setSelectedNode } = useApexStore();
  const router = useRouter();

  if (!selectedNode) return null;

  return (
    <div className="fixed right-0 top-0 h-screen w-[320px] bg-white border-l border-[#E2E6EA] shadow-2xl z-50 flex flex-col animate-slide-in-right">
      <div className="p-6 border-b border-[#E2E6EA] flex items-center justify-between">
        <h3 className="font-bold text-[#1A202C]">Account Details</h3>
        <button 
          onClick={() => setSelectedNode(null)}
          className="text-[#64748B] hover:text-[#1A202C]"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6">
          <p className="text-[10px] text-[#64748B] font-bold uppercase mb-1">Account ID</p>
          <p className="text-lg font-mono font-bold text-[#1D4ED8]">{selectedNode.id}</p>
          <div className="mt-2">
            <span className={clsx(
              "risk-badge",
              selectedNode.riskLevel === "flagged" ? "risk-high" :
              selectedNode.riskLevel === "suspicious" ? "risk-medium" : "risk-low"
            )}>
              {selectedNode.riskLevel.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#F8FAFC] p-3 rounded border border-[#E2E6EA]">
            <p className="text-[9px] text-[#64748B] font-bold uppercase mb-1">Transactions</p>
            <p className="text-sm font-bold text-[#1A202C]">{selectedNode.transactionCount}</p>
          </div>
          <div className="bg-[#F8FAFC] p-3 rounded border border-[#E2E6EA]">
            <p className="text-[9px] text-[#64748B] font-bold uppercase mb-1">Days Active</p>
            <p className="text-sm font-bold text-[#1A202C]">{selectedNode.daysActive}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <TrendingUp size={18} className="text-[#64748B] mt-0.5" />
            <div>
              <p className="text-[10px] text-[#64748B] font-bold uppercase">Total Volume</p>
              <p className="text-sm font-bold text-[#1A202C]">£{(selectedNode.totalVolume / 100).toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Link2 size={18} className="text-[#64748B] mt-0.5" />
            <div>
              <p className="text-[10px] text-[#64748B] font-bold uppercase">Flagged Links</p>
              <p className="text-sm font-bold text-red-600">{selectedNode.linkedFlaggedCount} Accounts</p>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-3">
          <button 
            onClick={() => router.push('/dashboard')}
            className="w-full btn btn-primary text-xs flex items-center justify-center gap-2"
          >
            <ExternalLink size={14} /> View Full Case
          </button>
          <button className="w-full btn border border-[#E2E6EA] text-[#1A202C] bg-white hover:bg-gray-50 text-xs">
            Add to Watchlist
          </button>
        </div>
      </div>
    </div>
  );
}
