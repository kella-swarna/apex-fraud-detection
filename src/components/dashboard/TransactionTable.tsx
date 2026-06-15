"use client";

import React, { useState } from "react";
import { useApexStore } from "@/store/apexStore";
import { clsx } from "clsx";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

export default function TransactionTable() {
  const { 
    transactions, 
    filterStatus, 
    filterRisk, 
    setFilter, 
    selectedTransaction, 
    setSelectedTransaction 
  } = useApexStore();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const filtered = transactions.filter(t => {
    const statusMatch = filterStatus === "All" || t.status === filterStatus.toLowerCase();
    const riskLevel = t.compositeRisk >= 0.75 ? "High" : t.compositeRisk >= 0.45 ? "Medium" : "Low";
    const riskMatch = filterRisk === "All" || riskLevel === filterRisk;
    const searchMatch = t.id.toLowerCase().includes(search.toLowerCase()) || 
                      t.customerId.toLowerCase().includes(search.toLowerCase());
    return statusMatch && riskMatch && searchMatch;
  });

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginated = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const getRiskColor = (score: number) => {
    if (score >= 0.75) return "bg-[#B91C1C]";
    if (score >= 0.45) return "bg-[#B45309]";
    return "bg-[#15803D]";
  };

  return (
    <div className="flex flex-col h-full bg-white border border-[#E2E6EA] rounded-lg overflow-hidden shadow-sm">
      {/* Header & Filters */}
      <div className="p-4 border-b border-[#E2E6EA] flex flex-wrap gap-4 items-center justify-between">
        <h3 className="text-sm font-bold text-[#1A202C]">Transactions</h3>
        
        <div className="flex gap-2 flex-1 max-w-2xl justify-end">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search TXN / Customer ID" 
              className="pl-8 pr-4 py-2 text-xs border border-[#E2E6EA] rounded focus:outline-none focus:border-[#1D4ED8] w-48"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select 
            className="text-xs border border-[#E2E6EA] rounded px-3 py-2 bg-white"
            value={filterStatus}
            onChange={(e) => setFilter("filterStatus", e.target.value)}
          >
            <option>All Status</option>
            <option>Safe</option>
            <option>Review</option>
            <option>Blocked</option>
          </select>

          <select 
            className="text-xs border border-[#E2E6EA] rounded px-3 py-2 bg-white"
            value={filterRisk}
            onChange={(e) => setFilter("filterRisk", e.target.value)}
          >
            <option>All Risk</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E6EA]">
            <tr>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">TXN ID</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Customer</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Amount</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Receiver</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider text-center">Risk Score</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6EA]">
            {paginated.map((t) => (
              <tr 
                key={t.id}
                onClick={() => setSelectedTransaction(t)}
                className={clsx(
                  "cursor-pointer transition-colors text-xs",
                  selectedTransaction?.id === t.id ? "bg-[#EFF6FF] border-l-2 border-[#1D4ED8]" : "hover:bg-[#F8FAFC]"
                )}
              >
                <td className="px-4 py-3 font-mono text-xs">{t.id}</td>
                <td className="px-4 py-3">
                  <p className="font-bold text-[#1A202C]">{t.customerName}</p>
                  <p className="text-[10px] text-[#64748B] font-mono">{t.customerId}</p>
                </td>
                <td className="px-4 py-3 font-bold">₹{(t.amount / 100).toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 font-mono text-[10px]">{t.receiverAccount}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-24 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={clsx("h-full rounded-full transition-all duration-300", getRiskColor(t.compositeRisk))} 
                        style={{ width: `${t.compositeRisk * 100}%` }} 
                      />
                    </div>
                    <span className="text-[10px] font-bold">{t.compositeRisk.toFixed(2)}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={clsx(
                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                    t.status === "safe" ? "bg-green-100 text-green-700" :
                    t.status === "review" ? "bg-amber-100 text-amber-700" :
                    t.status === "blocked" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                  )}>
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-[#1D4ED8] font-bold hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-[#E2E6EA] flex items-center justify-between">
        <p className="text-[10px] text-[#64748B]">
          Showing {(page-1)*rowsPerPage + 1}–{Math.min(page*rowsPerPage, filtered.length)} of {filtered.length}
        </p>
        <div className="flex gap-2">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 border border-[#E2E6EA] rounded disabled:opacity-50"
          >
            <ChevronLeft size={14} />
          </button>
          <button 
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 border border-[#E2E6EA] rounded disabled:opacity-50"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
