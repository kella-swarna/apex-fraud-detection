"use client";

import React, { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import { useApexStore } from "@/store/apexStore";
import { Search, History, ShieldAlert, CheckCircle, XCircle, SearchX } from "lucide-react";
import { clsx } from "clsx";

export default function TrackerPage() {
  const { transactions, caseActions } = useApexStore();
  const [search, setSearch] = useState("");

  // Only show resolved cases (Approved, Blocked)
  const resolvedCases = transactions.filter(t => t.status === "approved" || t.status === "blocked");

  const filtered = resolvedCases.filter(t => 
    t.id.toLowerCase().includes(search.toLowerCase()) || 
    t.customerId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageWrapper title="Resolution Tracker">
      <div className="flex flex-col h-[calc(100vh-160px)]">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#1A202C]">Case Archive & Tracker</h2>
            <p className="text-xs text-[#64748B]">Search and review previously actioned investigations</p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#94A3B8]" />
            <input 
              type="text" 
              placeholder="Search by TXN ID or Customer ID..." 
              className="pl-10 pr-4 py-2 text-sm border border-[#E2E6EA] rounded-md focus:outline-none focus:border-[#1D4ED8] w-80 bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 bg-white border border-[#E2E6EA] rounded-lg shadow-sm overflow-hidden flex flex-col">
          {filtered.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-[#94A3B8]">
              <SearchX size={48} className="mb-4 text-[#CBD5E1]" />
              <p className="font-bold">No resolved cases found</p>
              <p className="text-xs">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="overflow-y-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E6EA] sticky top-0 z-10">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Transaction Context</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Risk Profile</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Final Resolution</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Analyst Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EA]">
                  {filtered.map((txn) => {
                    const actions = caseActions[txn.id] || [];
                    const lastAction = actions[actions.length - 1]; // Get the latest note if exists

                    return (
                      <tr key={txn.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-[#1D4ED8] font-mono mb-1">{txn.id}</p>
                          <div className="text-xs text-[#64748B]">
                            <p>Cust: <span className="text-[#1A202C]">{txn.customerId}</span></p>
                            <p>Amt: <span className="font-bold text-[#1A202C]">₹{(txn.amount / 100).toLocaleString('en-IN')}</span></p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={clsx(
                            "px-2 py-1 rounded text-[10px] font-bold uppercase",
                            txn.compositeRisk >= 0.75 ? "bg-red-100 text-red-700" : 
                            txn.compositeRisk >= 0.45 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                          )}>
                            Score: {txn.compositeRisk.toFixed(2)}
                          </span>
                          <p className="text-[10px] text-[#64748B] mt-2 max-w-[150px] truncate" title={txn.flagReasons.join(", ")}>
                            {txn.flagReasons[0] || "No flags"}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {txn.status === "blocked" ? (
                              <XCircle className="text-[#B91C1C]" size={16} />
                            ) : (
                              <CheckCircle className="text-[#15803D]" size={16} />
                            )}
                            <span className={clsx(
                              "text-xs font-bold uppercase",
                              txn.status === "blocked" ? "text-[#B91C1C]" : "text-[#15803D]"
                            )}>
                              {txn.status}
                            </span>
                          </div>
                          {lastAction && (
                            <p className="text-[10px] text-[#94A3B8] mt-1 flex items-center gap-1">
                              <History size={10} />
                              {new Date(lastAction.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="bg-white border border-[#E2E6EA] p-3 rounded text-xs text-[#1A202C] max-w-sm">
                            {lastAction ? lastAction.note : <span className="text-[#94A3B8] italic">No investigation notes attached.</span>}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
