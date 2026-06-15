"use client";

import React from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import { useApexStore } from "@/store/apexStore";
import { clsx } from "clsx";
import { Clock, AlertTriangle, ArrowRight, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CasesPage() {
  const { transactions, setSelectedTransaction } = useApexStore();
  const router = useRouter();

  const reviewCases = transactions.filter(t => t.status === "review" || t.status === "blocked");

  return (
    <PageWrapper title="Case Management">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[#1A202C]">Active Investigation Queue</h2>
        <p className="text-xs text-[#64748B]">Prioritized list of transactions requiring analyst review</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {reviewCases.map((txn) => (
          <div key={txn.id} className="card flex flex-col hover:border-[#1D4ED8] transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-mono text-[#64748B] mb-1">{txn.id}</p>
                <div className="flex items-center gap-2">
                  <span className={clsx(
                    "risk-badge",
                    txn.compositeRisk >= 0.75 ? "risk-high" : "risk-medium"
                  )}>
                    {txn.compositeRisk.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-[#94A3B8] flex items-center gap-1">
                    <Clock size={10} /> 14m ago
                  </span>
                </div>
              </div>
              <button 
                onClick={() => {
                  setSelectedTransaction(txn);
                  router.push('/dashboard');
                }}
                className="p-1.5 rounded hover:bg-gray-100 text-[#64748B] group-hover:text-[#1D4ED8]"
              >
                <ExternalLink size={16} />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-lg font-bold text-[#1A202C]">₹{(txn.amount / 100).toLocaleString('en-IN')}</p>
              <p className="text-xs text-[#64748B] font-mono">{txn.receiverAccount}</p>
            </div>

            <div className="space-y-2 mb-6 flex-1">
              {txn.flagReasons.slice(0, 2).map((reason, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <AlertTriangle size={12} className="text-[#B45309] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-[#64748B] leading-tight line-clamp-1">{reason}</p>
                </div>
              ))}
              {txn.flagReasons.length > 2 && (
                <p className="text-[10px] text-[#1D4ED8] font-bold">+{txn.flagReasons.length - 2} more flags</p>
              )}
            </div>

            <div className="flex gap-2 pt-4 border-t border-[#F8FAFC]">
              <button 
                onClick={() => {
                  setSelectedTransaction(txn);
                  router.push('/dashboard');
                }}
                className="flex-1 btn btn-primary text-[10px] py-2"
              >
                Open Investigation
              </button>
              <button className="px-3 py-2 border border-[#E2E6EA] rounded hover:bg-gray-50">
                <ArrowRight size={14} className="text-[#64748B]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
