"use client";

import React from "react";
import { useApexStore } from "@/store/apexStore";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { Shield, CheckCircle, TrendingUp } from "lucide-react";
import { clsx } from "clsx";

const sparklineData = [
  { v: 40 }, { v: 35 }, { v: 55 }, { v: 45 }, { v: 60 }, { v: 50 }, { v: 65 }
];

export default function KPIStrip() {
  const { transactions } = useApexStore();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalToday = transactions.length * 24956; // Mock large number
  const alertsCount = transactions.filter(t => t.compositeRisk > 0.45).length;
  const blockedCount = transactions.filter(t => t.status === "blocked").length;
  const fraudPrevented = transactions
    .filter(t => t.status === "blocked")
    .reduce((acc, t) => acc + t.amount, 0) / 100000000; // in Cr (paise to Rs to Cr)
  
  const avgRisk = transactions.length > 0 
    ? transactions.reduce((acc, t) => acc + t.compositeRisk, 0) / transactions.length 
    : 0;

  if (!isMounted) {
    return <div className="grid grid-cols-5 gap-5 mb-8 h-32 animate-pulse bg-gray-100 rounded-lg"></div>;
  }

  return (
    <div className="grid grid-cols-5 gap-5 mb-8">
      {/* Card 1 */}
      <div className="card flex flex-col justify-between h-32">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-bold text-[#64748B] uppercase">Total Transactions</p>
          <TrendingUp size={14} className="text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-[#1A202C]">{totalToday.toLocaleString()}</h3>
        <div className="h-8 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line type="monotone" dataKey="v" stroke="#1D4ED8" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[10px] text-green-600 font-bold mt-1">+12.3% vs yesterday</p>
      </div>

      {/* Card 2 */}
      <div className="card flex flex-col justify-between h-32">
        <p className="text-[10px] font-bold text-[#64748B] uppercase">APP Risk Alerts</p>
        <h3 className="text-2xl font-bold text-[#B45309]">{alertsCount}</h3>
        <div className="flex items-center gap-1 text-red-500">
          <TrendingUp size={12} />
          <span className="text-[10px] font-bold">+8.1%</span>
        </div>
        <p className="text-[10px] text-[#64748B] mt-1">High/Medium risk flagged</p>
      </div>

      {/* Card 3 */}
      <div className="card flex flex-col justify-between h-32">
        <p className="text-[10px] font-bold text-[#64748B] uppercase">Blocked Transactions</p>
        <h3 className="text-2xl font-bold text-[#B91C1C]">{blockedCount}</h3>
        <Shield size={16} className="text-[#B91C1C] mt-1" />
        <p className="text-[10px] text-[#64748B] mt-1">Policy enforcement active</p>
      </div>

      {/* Card 4 */}
      <div className="card flex flex-col justify-between h-32">
        <p className="text-[10px] font-bold text-[#64748B] uppercase">Fraud Prevented</p>
        <h3 className="text-2xl font-bold text-[#15803D]">₹{fraudPrevented.toFixed(2)} Cr</h3>
        <CheckCircle size={16} className="text-[#15803D] mt-1" />
        <p className="text-[10px] text-[#64748B] mt-1">Confirmed block value</p>
      </div>

      {/* Card 5 */}
      <div className="card flex flex-col justify-between h-32">
        <p className="text-[10px] font-bold text-[#64748B] uppercase">Avg Risk Score</p>
        <h3 className="text-2xl font-bold text-[#1A202C]">{avgRisk.toFixed(2)}</h3>
        <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
          <div 
            className={clsx(
              "h-full rounded-full transition-all duration-500",
              avgRisk > 0.75 ? "bg-[#B91C1C]" : avgRisk > 0.45 ? "bg-[#B45309]" : "bg-[#15803D]"
            )} 
            style={{ width: `${avgRisk * 100}%` }} 
          />
        </div>
        <p className="text-[10px] text-[#64748B] mt-1">System-wide threat level</p>
      </div>
    </div>
  );
}
