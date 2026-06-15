"use client";

import React, { useState, useEffect } from "react";
import { useApexStore } from "@/store/apexStore";
import { clsx } from "clsx";

export default function LiveAlertFeed() {
  const { alerts, setSelectedTransaction, transactions } = useApexStore();

  const handleAlertClick = (txnId: string) => {
    const txn = transactions.find(t => t.id === txnId);
    if (txn) setSelectedTransaction(txn);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-[#1A202C]">Live Alerts</h3>
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 flex flex-col gap-3">
        {alerts.length === 0 && (
          <div className="text-center py-10 opacity-50">
            <p className="text-xs">No active alerts</p>
          </div>
        )}
        
        {alerts.map((alert) => (
          <div 
            key={alert.id}
            onClick={() => handleAlertClick(alert.transactionId)}
            className={clsx(
              "bg-white border border-[#E2E6EA] rounded-md p-3 cursor-pointer hover:border-[#1D4ED8] transition-all border-l-[3px] animate-slide-down",
              alert.riskLevel === "high" ? "border-l-[#B91C1C]" : "border-l-[#B45309]"
            )}
          >
            <div className="flex justify-between items-start mb-1">
              <span className="text-sm font-bold">₹{(alert.amount / 100).toLocaleString('en-IN')}</span>
              <span className={clsx(
                "text-[10px] font-bold px-1.5 py-0.5 rounded text-white",
                alert.riskLevel === "high" ? "bg-[#B91C1C]" : "bg-[#B45309]"
              )}>
                {alert.riskScore.toFixed(2)}
              </span>
            </div>
            
            <p className="text-[10px] text-[#64748B] font-mono mb-1">{alert.customerId}</p>
            
            <p className="text-[10px] text-[#1A202C] font-mono mb-2 truncate">
              → {transactions.find(t => t.id === alert.transactionId)?.receiverAccount}
            </p>
            
            <div className="flex justify-between items-center">
              <span className="text-[9px] bg-gray-100 text-[#64748B] px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">
                {alert.tag}
              </span>
              <span className="text-[9px] text-[#94A3B8]">
                <ClientTime timestamp={alert.timestamp} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ClientTime({ timestamp }: { timestamp: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <>{new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</>;
}
