"use client";

import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useApexStore } from "@/store/apexStore";
import { startSimulator } from "@/lib/simulateTransactions";

export default function PageWrapper({ 
  children, 
  title 
}: { 
  children: React.ReactNode; 
  title: string;
}) {
  const { isLiveFeedActive, addTransaction } = useApexStore();

  useEffect(() => {
    if (isLiveFeedActive) {
      const cleanup = startSimulator((txn) => {
        addTransaction(txn);
      });
      return cleanup;
    }
  }, [isLiveFeedActive, addTransaction]);

  return (
    <div className="min-w-[1280px] min-h-screen flex">
      <Sidebar />
      <div className="flex-1 ml-[240px] flex flex-col">
        <Topbar title={title} />
        <main className="flex-1 p-8 bg-[#F4F5F7]">
          {children}
        </main>
      </div>
    </div>
  );
}
