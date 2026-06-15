import { Transaction, Alert, AccountNode, GraphEdge, BehavioralProfile } from "../types";

export const api = {
  getTransactions: async (params?: any) => {
    const query = params ? new URLSearchParams(params).toString() : "";
    const res = await fetch(`/api/transactions?${query}`);
    return res.json();
  },
  getAlerts: async (): Promise<Alert[]> => {
    const res = await fetch("/api/alerts");
    return res.json();
  },
  getNetwork: async (): Promise<{ nodes: AccountNode[]; edges: GraphEdge[] }> => {
    const res = await fetch("/api/graph/network");
    return res.json();
  },
  getBehavioral: async (userId: string): Promise<BehavioralProfile> => {
    const res = await fetch(`/api/behavioral/${userId}`);
    return res.json();
  }
};
