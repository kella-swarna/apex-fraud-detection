"use client";

import React, { useState } from "react";
import { useApexStore } from "@/store/apexStore";
import RiskGauge from "../risk/RiskGauge";
import RiskBreakdownBars from "../risk/RiskBreakdownBars";
import WhyFlaggedList from "../risk/WhyFlaggedList";
import { Check, X, Search, ChevronDown, Clock, User, Activity, Share2, ArrowRight, FileText, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";

export default function CaseDetailPanel() {
  const { 
    selectedTransaction, 
    updateTransactionStatus, 
    addCaseAction, 
    analystNotes, 
    setAnalystNote,
    caseActions,
    accounts,
    setSelectedNode
  } = useApexStore();

  const router = useRouter();
  const [note, setNote] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);

  const navigateToModule = (path: string) => {
    if (path === "/graph") {
      let account = accounts.find(a => a.id === selectedTransaction?.customerId);
      // DEMO OVERRIDE: Link missing mock accounts based on risk level
      if (!account && selectedTransaction) {
        if (selectedTransaction.compositeRisk >= 0.75) {
          account = accounts.find(a => a.id === "AC-MULE-01");
        } else if (selectedTransaction.compositeRisk >= 0.45) {
          account = accounts.find(a => a.id === "AC-SUSP-01");
        } else {
          account = accounts.find(a => a.id === "AC-CLEAN-01");
        }
      }
      if (account) setSelectedNode(account);
    }
    router.push(path);
  };

  if (!selectedTransaction) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-[#94A3B8] text-center p-10 opacity-60">
        <div className="w-16 h-16 border-2 border-dashed border-[#CBD5E1] rounded-full flex items-center justify-center mb-4">
          <Search size={24} />
        </div>
        <p className="text-sm font-bold">No Transaction Selected</p>
        <p className="text-[10px] mt-1 max-w-[180px]">Select a transaction from the table or alert feed to analyze.</p>
      </div>
    );
  }

  const handleAction = (type: "approved" | "blocked" | "review") => {
    updateTransactionStatus(selectedTransaction.id, type);
    addCaseAction(selectedTransaction.id, {
      action: type,
      analystId: "J. Patel",
      timestamp: new Date().toISOString(),
      note: note || "No investigation notes provided."
    });
    setNote("");
    
    // Toast logic would go here
    alert(`Transaction ${selectedTransaction.id} has been ${type}`);
  };

  const actions = caseActions[selectedTransaction.id] || [];

  return (
    <div className="flex flex-col h-full overflow-y-auto custom-scrollbar pr-1">
      {/* Identity Header */}
      <section className="mb-6 pb-4 border-b border-[#E2E6EA]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-[#64748B]">
            <FileText size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Transaction Context</span>
          </div>
          <div className="flex items-center gap-1 text-[#64748B] text-[10px]">
            <Calendar size={12} />
            <span>{new Date(selectedTransaction.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
          </div>
        </div>
        <div className="bg-[#F8FAFC] rounded-md p-3 border border-[#E2E6EA]">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[10px] text-[#64748B] uppercase font-bold">TXN ID</p>
              <p className="text-sm font-mono font-bold text-[#1D4ED8]">{selectedTransaction.id}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-[#64748B] uppercase font-bold">Amount</p>
              <p className="text-sm font-bold text-[#1A202C]">₹{(selectedTransaction.amount / 100).toLocaleString('en-IN')}</p>
            </div>
          </div>
          <div className="flex justify-between items-end border-t border-[#E2E6EA] pt-2 mt-2">
            <div>
              <p className="text-[9px] text-[#64748B] uppercase">Sender</p>
              <p className="text-xs font-bold text-[#1A202C]">{selectedTransaction.customerName}</p>
              <p className="text-[10px] text-[#64748B] font-mono">{selectedTransaction.customerId}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-[#64748B] uppercase">Receiver</p>
              <p className="text-xs font-mono text-[#1A202C]">{selectedTransaction.receiverAccount}</p>
            </div>
          </div>
        </div>
      </section>
      {/* Risk Gauge Section */}
      <section className="mb-6">
        <RiskGauge score={selectedTransaction.compositeRisk} />
      </section>

      {/* Risk Breakdown */}
      <section className="mb-8 border-t border-[#E2E6EA] pt-6">
        <RiskBreakdownBars 
          behavioral={selectedTransaction.behavioralScore} 
          network={selectedTransaction.networkScore} 
        />
      </section>

      {/* Why Flagged */}
      <section className="mb-6">
        <WhyFlaggedList reasons={selectedTransaction.flagReasons} />
      </section>

      {/* Deep Analysis Interlinks */}
      <section className="mb-8 p-4 bg-[#F8FAFC] rounded-lg border border-[#E2E6EA]">
        <h4 className="text-[10px] font-bold text-[#64748B] uppercase mb-3 flex items-center gap-2">
          <Activity size={12} /> Deep Analysis
        </h4>
        <div className="space-y-2">
          <button 
            onClick={() => navigateToModule("/behavioral")}
            className="w-full flex items-center justify-between p-2.5 bg-white border border-[#E2E6EA] rounded-md text-xs font-medium text-[#1A202C] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-all group"
          >
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-[#3B82F6]" />
              <span>Track Behavioral Profile</span>
            </div>
            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </button>
          
          <button 
            onClick={() => navigateToModule("/graph")}
            className="w-full flex items-center justify-between p-2.5 bg-white border border-[#E2E6EA] rounded-md text-xs font-medium text-[#1A202C] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-all group"
          >
            <div className="flex items-center gap-2">
              <Share2 size={14} className="text-[#10B981]" />
              <span>View Network Connections</span>
            </div>
            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </button>
        </div>
      </section>

      {/* Analyst Actions */}
      <section className="mb-8 border-t border-[#E2E6EA] pt-6">
        <h4 className="text-[10px] font-bold text-[#64748B] uppercase mb-4">Analyst Actions</h4>
        
        <div className="grid grid-cols-3 gap-2 mb-4">
          <button 
            onClick={() => handleAction("approved")}
            className="btn btn-approve flex items-center justify-center gap-1.5 text-xs py-2.5"
          >
            <Check size={14} /> Approve
          </button>
          <button 
            onClick={() => handleAction("blocked")}
            className="btn btn-block flex items-center justify-center gap-1.5 text-xs py-2.5"
          >
            <X size={14} /> Block
          </button>
          <button 
            onClick={() => handleAction("review")}
            className="btn btn-review flex items-center justify-center gap-1.5 text-xs py-2.5"
          >
            <Clock size={14} /> Review
          </button>
        </div>

        <textarea 
          placeholder="Add Investigation Note..."
          className="w-full h-24 text-xs border border-[#E2E6EA] rounded-md p-3 focus:outline-none focus:border-[#1D4ED8] bg-[#F8FAFC]"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => setAnalystNote(selectedTransaction.id, note)}
        />
      </section>

      {/* Action History */}
      <section className="pb-8">
        <button 
          onClick={() => setHistoryOpen(!historyOpen)}
          className="w-full flex items-center justify-between py-2 border-b border-[#E2E6EA] text-[10px] font-bold text-[#64748B] uppercase"
        >
          <span>Action History ({actions.length})</span>
          <ChevronDown size={14} className={clsx("transition-transform", historyOpen && "rotate-180")} />
        </button>

        {historyOpen && (
          <div className="mt-4 space-y-4">
            {actions.length === 0 ? (
              <p className="text-[10px] text-[#94A3B8]">No actions taken yet.</p>
            ) : (
              actions.map((act, i) => (
                <div key={i} className="border-l-2 border-[#E2E6EA] pl-4 py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={clsx(
                      "text-[9px] font-bold uppercase px-1.5 rounded",
                      act.action === "approved" ? "bg-green-100 text-green-700" :
                      act.action === "blocked" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {act.action}
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">{new Date(act.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-[#1A202C] mb-1">{act.note}</p>
                  <div className="flex items-center gap-1 text-[10px] text-[#64748B]">
                    <User size={10} />
                    <span>{act.analystId}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}
