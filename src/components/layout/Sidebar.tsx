"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Network, 
  Activity, 
  FolderOpen, 
  Settings,
  Shield,
  History
} from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { name: "Network Graph", href: "/graph", icon: Network },
  { name: "Behavioral", href: "/behavioral", icon: Activity },
  { name: "Cases", href: "/cases", icon: FolderOpen },
  { name: "Resolution Tracker", href: "/tracker", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] bg-[#1C2B3A] h-screen fixed left-0 top-0 flex flex-col text-[#CBD5E1]">
      <div className="p-6 flex items-center gap-3">
        <Shield className="text-white w-8 h-8" />
        <div>
          <h1 className="text-white font-bold text-xl leading-none">APEX</h1>
          <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider mt-1">Fraud Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-6 py-3 transition-colors border-l-3",
                isActive 
                  ? "bg-white/10 text-white border-[#1D4ED8]" 
                  : "hover:bg-white/5 border-transparent"
              )}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
            JP
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">J. Patel</p>
            <p className="text-[10px] text-[#94A3B8] truncate">Fraud Analyst L2</p>
          </div>
          <Settings size={16} className="ml-auto cursor-pointer hover:text-white" />
        </div>
      </div>
    </aside>
  );
}
