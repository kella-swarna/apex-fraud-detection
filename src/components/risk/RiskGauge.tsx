"use client";

import React from "react";
import { clsx } from "clsx";

export default function RiskGauge({ score }: { score: number }) {
  const radius = 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  
  // 270 degree sweep (from 225 to 315 effectively, or 0.75 of full circle)
  const sweepAngle = 270;
  const offset = circumference - (score * (sweepAngle / 360)) * circumference;

  const getRiskColor = (s: number) => {
    if (s >= 0.75) return "#B91C1C";
    if (s >= 0.45) return "#B45309";
    return "#15803D";
  };

  const label = score >= 0.75 ? "HIGH RISK" : score >= 0.45 ? "MEDIUM RISK" : "SAFE";

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative w-[200px] h-[140px] flex justify-center items-center overflow-hidden">
        <svg height="160" width="160" className="transform -rotate-[225deg]">
          {/* Background track */}
          <circle
            stroke="#E2E6EA"
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset: circumference - (270 / 360) * circumference }}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx="80"
            cy="80"
          />
          {/* Progress bar */}
          <circle
            stroke={getRiskColor(score)}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset: offset, transition: "stroke-dashoffset 0.5s ease" }}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx="80"
            cy="80"
          />
        </svg>
        
        <div className="absolute top-[55px] text-center">
          <p className="text-4xl font-bold text-[#1A202C]">{score.toFixed(2)}</p>
          <p className={clsx("text-[10px] font-bold mt-1", score >= 0.75 ? "text-[#B91C1C]" : score >= 0.45 ? "text-[#B45309]" : "text-[#15803D]")}>
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}
