"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";

export default function WhyFlaggedList({ reasons }: { reasons: string[] }) {
  return (
    <div>
      <h4 className="text-[10px] font-bold text-[#64748B] uppercase mb-3">Why Flagged</h4>
      <div className="space-y-2">
        {reasons.length === 0 ? (
          <p className="text-xs text-[#94A3B8]">No automated flags triggered.</p>
        ) : (
          reasons.map((reason, idx) => (
            <div key={idx} className="flex items-start gap-2 bg-[#FFFBEB] border border-[#FEF3C7] p-2 rounded">
              <AlertTriangle size={14} className="text-[#B45309] shrink-0 mt-0.5" />
              <p className="text-[11px] leading-tight text-[#92400E] font-medium">{reason}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
