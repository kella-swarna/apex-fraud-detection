"use client";

import React from "react";
import { useApexStore } from "@/store/apexStore";
import { Bell, Wifi, WifiOff } from "lucide-react";
import { clsx } from "clsx";

export default function Topbar({ title }: { title: string }) {
  const { isLiveFeedActive, toggleLiveFeed, alerts } = useApexStore();

  return (
    <header className="h-16 bg-white border-b border-[#E2E6EA] flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-6">
        <h2 className="text-lg font-semibold text-[#1A202C]">{title}</h2>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
          <div className={clsx("w-2 h-2 rounded-full", isLiveFeedActive ? "bg-red-500 animate-pulse" : "bg-gray-400")} />
          <span className="text-[10px] font-bold tracking-widest text-[#64748B]">LIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleLiveFeed}
          className={clsx(
            "flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-md transition-all",
            isLiveFeedActive 
              ? "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]" 
              : "bg-gray-100 text-gray-500 border border-gray-200"
          )}
        >
          {isLiveFeedActive ? <Wifi size={14} /> : <WifiOff size={14} />}
          Live Feed {isLiveFeedActive ? "ON" : "OFF"}
        </button>

        <div className="relative cursor-pointer group">
          <Bell size={20} className="text-[#64748B] group-hover:text-[#1A202C]" />
          {alerts.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#B91C1C] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
              {alerts.length}
            </span>
          )}
        </div>

        <div className="text-right">
          <p className="text-[10px] text-[#94A3B8] font-medium">Last sync</p>
          <p className="text-[10px] text-[#64748B] font-bold uppercase">12 seconds ago</p>
        </div>
      </div>
    </header>
  );
}
