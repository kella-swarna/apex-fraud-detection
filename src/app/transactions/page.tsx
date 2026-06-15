"use client";

import React from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import TransactionTable from "@/components/dashboard/TransactionTable";
import CaseDetailPanel from "@/components/dashboard/CaseDetailPanel";
import { Download } from "lucide-react";
import { useApexStore } from "@/store/apexStore";

export default function TransactionsPage() {
  const { transactions } = useApexStore();

  const handleExport = () => {
    const headers = ["ID", "Customer", "Amount", "Status", "Risk Score"];
    const rows = transactions.map(t => [t.id, t.customerName, t.amount, t.status, t.compositeRisk]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `apex_transactions_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PageWrapper title="Transaction Ledger">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#1A202C]">All Transactions</h2>
          <p className="text-xs text-[#64748B]">View and audit complete transaction history</p>
        </div>
        <button 
          onClick={handleExport}
          className="btn border border-[#E2E6EA] bg-white text-[#1A202C] hover:bg-gray-50 flex items-center gap-2 text-sm"
        >
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-[1fr_320px] gap-6 items-start">
        <div className="h-[calc(100vh-240px)]">
          <TransactionTable />
        </div>
        <div className="bg-white border border-[#E2E6EA] rounded-lg p-5 shadow-sm h-[calc(100vh-240px)] overflow-hidden">
          <CaseDetailPanel />
        </div>
      </div>
    </PageWrapper>
  );
}
