"use client";

import React from "react";
import { clsx } from "clsx";

interface Props {
  breakdown: { impersonation: number; investment: number; other: number };
}

export default function TypologyCard({ breakdown }: Props) {
  const mostLikely = breakdown.impersonation > breakdown.investment ? "Impersonation Scam" : "Investment Scam";
  const confidence = Math.max(breakdown.impersonation, breakdown.investment);

  return (
    <div className="card">
      <h3 className="text-[10px] font-bold text-[#64748B] uppercase mb-4">Scam Typology Inference</h3>
      
      <div className="flex w-full h-8 rounded-md overflow-hidden mb-4">
        <div 
          className="bg-[#B91C1C] h-full flex items-center justify-center text-[9px] text-white font-bold" 
          style={{ width: `${breakdown.impersonation}%` }}
        >
          {breakdown.impersonation > 15 && `IMPER. ${breakdown.impersonation}%`}
        </div>
        <div 
          className="bg-[#B45309] h-full flex items-center justify-center text-[9px] text-white font-bold" 
          style={{ width: `${breakdown.investment}%` }}
        >
          {breakdown.investment > 15 && `INVEST. ${breakdown.investment}%`}
        </div>
        <div 
          className="bg-[#64748B] h-full flex items-center justify-center text-[9px] text-white font-bold" 
          style={{ width: `${breakdown.other}%` }}
        >
          {breakdown.other > 15 && `OTHER ${breakdown.other}%`}
        </div>
      </div>

      <div className="bg-[#F8FAFC] border border-[#E2E6EA] p-4 rounded-md">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs text-[#1A202C]">Most Likely Typology</p>
          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded">HIGH CONFIDENCE</span>
        </div>
        <p className="text-lg font-bold text-[#1A202C]">{mostLikely} ({confidence}%)</p>
        <p className="text-[10px] text-[#64748B] mt-2 leading-relaxed">
          The behavioral pattern matches known impersonation signatures, including navigation to the help center and extended dwell on the payment confirmation screen.
        </p>
      </div>
    </div>
  );
}
