"use client";

import React from "react";
import { clsx } from "clsx";

interface Props {
  behavioral: number;
  network: number;
}

export default function RiskBreakdownBars({ behavioral, network }: Props) {
  const getBarColor = (score: number) => {
    if (score >= 0.75) return "bg-[#B91C1C]";
    if (score >= 0.45) return "bg-[#B45309]";
    return "bg-[#15803D]";
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-1">
          <p className="text-[10px] font-bold text-[#64748B] uppercase">Behavioral Risk</p>
          <span className="text-[10px] font-bold">{behavioral.toFixed(2)}</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className={clsx("h-full rounded-full transition-all duration-500", getBarColor(behavioral))} 
            style={{ width: `${behavioral * 100}%` }} 
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <p className="text-[10px] font-bold text-[#64748B] uppercase">Network / Mule Risk</p>
          <span className="text-[10px] font-bold">{network.toFixed(2)}</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className={clsx("h-full rounded-full transition-all duration-500", getBarColor(network))} 
            style={{ width: `${network * 100}%` }} 
          />
        </div>
      </div>
    </div>
  );
}
