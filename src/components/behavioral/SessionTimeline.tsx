"use client";

import React from "react";
import { SessionEvent } from "@/types";
import { AlertTriangle, Clock } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { clsx } from "clsx";

export default function SessionTimeline({ events, score }: { events: SessionEvent[], score: number }) {
  // Mock data for area chart
  const chartData = events.map((e, i) => ({
    name: e.type,
    score: e.anomalous ? 0.8 : 0.2 + (Math.random() * 0.2)
  }));

  return (
    <div className="card h-full flex flex-col">
      <h3 className="text-sm font-bold text-[#1A202C] mb-6">Session Timeline</h3>
      
      <div className="flex-1 flex flex-col">
        {/* Timeline visualization */}
        <div className="relative flex justify-between items-center px-4 mb-12">
          <div className="absolute left-0 right-0 h-[1px] bg-[#E2E6EA] top-1/2 -z-0" />
          
          {events.map((event, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center">
              <div className="absolute -top-6 text-[9px] font-bold text-[#64748B] flex items-center gap-0.5">
                <Clock size={10} /> {event.dwell}s
              </div>
              
              <div className={clsx(
                "w-3 h-3 rounded-full border-2 border-white shadow-sm",
                event.anomalous ? "bg-[#B45309]" : "bg-[#94A3B8]"
              )} />
              
              <div className={clsx(
                "absolute top-5 px-2 py-1 rounded text-[9px] font-bold whitespace-nowrap",
                event.anomalous ? "bg-[#FFFBEB] text-[#B45309] border border-[#FEF3C7]" : "text-[#64748B]"
              )}>
                {event.anomalous && <AlertTriangle size={10} className="inline mr-1" />}
                {event.type.replace("_", " ")}
              </div>
            </div>
          ))}
        </div>

        {/* Anomaly Chart */}
        <div className="flex-1 mt-8">
          <p className="text-[10px] font-bold text-[#64748B] uppercase mb-4">Behavioral Anomaly Score</p>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={score > 0.6 ? "#FEF3C7" : "#DBEAFE"} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={score > 0.6 ? "#FEF3C7" : "#DBEAFE"} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <YAxis domain={[0, 1]} hide />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke={score > 0.6 ? "#B45309" : "#1D4ED8"} 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
