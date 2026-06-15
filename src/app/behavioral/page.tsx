"use client";

import React, { useState, useEffect } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import SessionTimeline from "@/components/behavioral/SessionTimeline";
import BaselineChart from "@/components/behavioral/BaselineChart";
import TypologyCard from "@/components/behavioral/TypologyCard";
import { mockBehavioral } from "@/data/mockBehavioral";
import { BehavioralProfile } from "@/types";
import { User, ChevronDown, AlertCircle, ArrowLeft, FileText } from "lucide-react";
import { useApexStore } from "@/store/apexStore";
import { useRouter } from "next/navigation";

export default function BehavioralPage() {
  const { selectedTransaction } = useApexStore();
  const router = useRouter();
  const [selectedUserId, setSelectedUserId] = useState(mockBehavioral[0].userId);
  const [profile, setProfile] = useState<BehavioralProfile | null>(null);

  useEffect(() => {
    // If we have a transaction selected from the dashboard, use that user
    if (selectedTransaction?.customerId) {
      const behavioralExists = mockBehavioral.some(p => p.userId === selectedTransaction.customerId);
      if (behavioralExists) {
        setSelectedUserId(selectedTransaction.customerId);
      }
    }
  }, [selectedTransaction]);

  useEffect(() => {
    const found = mockBehavioral.find(p => p.userId === selectedUserId);
    setProfile(found || null);
  }, [selectedUserId]);

  if (!profile) return null;

  return (
    <PageWrapper title="Behavioral Profiling">
      
      {/* Context Banner */}
      {selectedTransaction && (
        <div className="mb-6 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-[#3B82F6] p-1.5 rounded-md text-white">
              <FileText size={16} />
            </div>
            <div>
              <p className="text-[10px] text-[#1E3A8A] font-bold uppercase">Investigating Context</p>
              <p className="text-sm text-[#1E40AF]">
                Triggered by Transaction <span className="font-mono font-bold">{selectedTransaction.id}</span> 
                {' '}(₹{(selectedTransaction.amount / 100).toLocaleString('en-IN')})
              </p>
            </div>
          </div>
          <button 
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#BFDBFE] rounded text-xs font-bold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Investigation
          </button>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-[#1C2B3A] p-2 rounded-lg">
            <User className="text-white" size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-[#1A202C]">{profile.userId}</h2>
              <span className="bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold px-2 py-0.5 rounded border border-[#FDE68A]">
                ANOMALOUS ACTIVITY
              </span>
            </div>
            <p className="text-xs text-[#64748B]">Profiling based on 90-day transaction and session history</p>
          </div>
        </div>

        <div className="relative">
          <select 
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="appearance-none bg-white border border-[#E2E6EA] rounded-md pl-4 pr-10 py-2.5 text-sm font-bold text-[#1A202C] focus:outline-none focus:border-[#1D4ED8]"
          >
            {mockBehavioral.map(p => (
              <option key={p.userId} value={p.userId}>{p.userId}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-3.5 text-[#64748B] pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 h-[calc(100vh-280px)]">
        <section className="h-full">
          <SessionTimeline events={profile.sessionEvents} score={profile.behavioralScore} />
        </section>

        <section className="space-y-8 h-full overflow-y-auto custom-scrollbar pr-2">
          <BaselineChart />
          
          <div className="card">
            <h3 className="text-[10px] font-bold text-[#64748B] uppercase mb-4">Anomaly Comparison</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">Avg Payment Amount</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono">₹{(profile.historicalAvgAmount / 100).toLocaleString('en-IN')}</span>
                  <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                    ₹{(profile.currentAmount / 100).toLocaleString('en-IN')} ⬆
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">Usual Time of Day</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono">{profile.usualHour}</span>
                  <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                    {profile.currentHour} <AlertCircle size={12} />
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-xs text-[#64748B]">Known Payees</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono">{profile.knownPayees} known</span>
                  <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                    1 new, unverified <AlertCircle size={12} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <TypologyCard breakdown={profile.typologyBreakdown} />
        </section>
      </div>
    </PageWrapper>
  );
}
