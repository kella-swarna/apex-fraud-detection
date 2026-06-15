import { create } from "zustand";
import { Transaction, Alert, AccountNode, CaseAction } from "../types";
import { mockTransactions } from "../data/mockTransactions";
import { mockAlerts } from "../data/mockAlerts";
import { mockAccounts } from "../data/mockAccounts";

interface ApexState {
  transactions: Transaction[];
  alerts: Alert[];
  selectedTransaction: Transaction | null;
  selectedNode: AccountNode | null;
  filterStatus: string;
  filterRisk: string;
  isLiveFeedActive: boolean;
  analystNotes: Record<string, string>;
  caseActions: Record<string, CaseAction[]>;
  accounts: AccountNode[];

  // Actions
  setTransactions: (txns: Transaction[]) => void;
  addTransaction: (txn: Transaction) => void;
  updateTransactionStatus: (id: string, status: Transaction["status"]) => void;
  setSelectedTransaction: (txn: Transaction | null) => void;
  setSelectedNode: (node: AccountNode | null) => void;
  setFilter: (key: "filterStatus" | "filterRisk", value: string) => void;
  toggleLiveFeed: () => void;
  addCaseAction: (txnId: string, action: CaseAction) => void;
  setAnalystNote: (txnId: string, note: string) => void;
}

export const useApexStore = create<ApexState>((set) => ({
  transactions: mockTransactions,
  alerts: mockAlerts,
  selectedTransaction: null,
  selectedNode: null,
  filterStatus: "All",
  filterRisk: "All",
  isLiveFeedActive: true,
  analystNotes: {},
  caseActions: {},
  accounts: mockAccounts,

  setTransactions: (transactions) => set({ transactions }),
  addTransaction: (txn) => set((state) => ({ 
    transactions: [txn, ...state.transactions],
    alerts: txn.compositeRisk > 0.75 ? [
      {
        id: `ALR-${Date.now()}`,
        transactionId: txn.id,
        customerId: txn.customerId,
        amount: txn.amount,
        riskScore: txn.compositeRisk,
        riskLevel: "high",
        timestamp: txn.timestamp,
        tag: "Session Anomaly" // Default tag for live
      },
      ...state.alerts
    ] : state.alerts
  })),
  updateTransactionStatus: (id, status) => set((state) => ({
    transactions: state.transactions.map((t) => t.id === id ? { ...t, status } : t)
  })),
  setSelectedTransaction: (selectedTransaction) => set({ selectedTransaction }),
  setSelectedNode: (selectedNode) => set({ selectedNode }),
  setFilter: (key, value) => set({ [key]: value }),
  toggleLiveFeed: () => set((state) => ({ isLiveFeedActive: !state.isLiveFeedActive })),
  addCaseAction: (txnId, action) => set((state) => ({
    caseActions: {
      ...state.caseActions,
      [txnId]: [...(state.caseActions[txnId] || []), action]
    }
  })),
  setAnalystNote: (txnId, note) => set((state) => ({
    analystNotes: { ...state.analystNotes, [txnId]: note }
  })),
}));
