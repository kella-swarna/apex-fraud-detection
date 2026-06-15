"use client";

import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const data = Array.from({ length: 30 }).map((_, i) => ({
  date: `May ${i + 1}`,
  baseline: 15000 + Math.random() * 5000,
  current: i > 25 ? 45000 + Math.random() * 10000 : 14000 + Math.random() * 6000
}));

export default function BaselineChart() {
  return (
    <div className="card h-[280px]">
      <h3 className="text-[10px] font-bold text-[#64748B] uppercase mb-4">90-Day Payment Baseline</h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E6EA" />
            <XAxis 
              dataKey="date" 
              textAnchor="end" 
              height={40} 
              interval={5} 
              fontSize={9} 
              tick={{ fill: '#94A3B8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              fontSize={9} 
              tick={{ fill: '#94A3B8' }} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v/1000}k`}
            />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="current" 
              stroke="#B91C1C" 
              fill="#FEE2E2" 
              fillOpacity={0.5} 
              strokeWidth={2}
            />
            <Line 
              type="monotone" 
              dataKey="baseline" 
              stroke="#64748B" 
              strokeDasharray="5 5" 
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-0.5 bg-[#B91C1C]" />
          <span className="text-[9px] font-bold text-[#64748B]">CURRENT</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-0.5 bg-[#64748B] border-dashed border-t" />
          <span className="text-[9px] font-bold text-[#64748B]">90-DAY BASELINE</span>
        </div>
      </div>
    </div>
  );
}
