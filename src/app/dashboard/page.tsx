"use client";

import React from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import KPIStrip from "@/components/dashboard/KPIStrip";
import LiveAlertFeed from "@/components/dashboard/LiveAlertFeed";
import TransactionTable from "@/components/dashboard/TransactionTable";
import CaseDetailPanel from "@/components/dashboard/CaseDetailPanel";

export default function DashboardPage() {
  return (
    <PageWrapper title="Live Operations Dashboard">
      <KPIStrip />
      
      <div className="grid grid-cols-[22%_50%_28%] gap-6 h-[calc(100vh-320px)] min-h-[600px]">
        {/* Left Column: Alerts */}
        <section className="bg-[#F8FAFC]/50 rounded-lg">
          <LiveAlertFeed />
        </section>

        {/* Center Column: Transactions */}
        <section className="min-w-0">
          <TransactionTable />
        </section>

        {/* Right Column: Case Details */}
        <section className="bg-white border border-[#E2E6EA] rounded-lg p-5 shadow-sm overflow-hidden">
          <CaseDetailPanel />
        </section>
      </div>
    </PageWrapper>
  );
}
