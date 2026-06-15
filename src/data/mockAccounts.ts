import { AccountNode, GraphEdge } from "../types";

export const mockAccounts: AccountNode[] = [
  // Mule Ring (Chain Pattern: A -> B -> C -> D -> E -> F)
  { id: "AC-MULE-01", label: "Account 01", riskLevel: "flagged", transactionCount: 142, totalVolume: 120000000, daysActive: 12, linkedFlaggedCount: 5 },
  { id: "AC-MULE-02", label: "Account 02", riskLevel: "flagged", transactionCount: 89, totalVolume: 85000000, daysActive: 14, linkedFlaggedCount: 4 },
  { id: "AC-MULE-03", label: "Account 03", riskLevel: "flagged", transactionCount: 110, totalVolume: 92000000, daysActive: 10, linkedFlaggedCount: 4 },
  { id: "AC-MULE-04", label: "Account 04", riskLevel: "flagged", transactionCount: 65, totalVolume: 45000000, daysActive: 8, linkedFlaggedCount: 3 },
  { id: "AC-MULE-05", label: "Account 05", riskLevel: "flagged", transactionCount: 45, totalVolume: 32000000, daysActive: 5, linkedFlaggedCount: 3 },
  { id: "AC-MULE-06", label: "Account 06", riskLevel: "flagged", transactionCount: 32, totalVolume: 28000000, daysActive: 4, linkedFlaggedCount: 2 },

  // Suspicious
  ...Array.from({ length: 8 }).map((_, i) => ({
    id: `AC-SUSP-${(i + 1).toString().padStart(2, "0")}`,
    label: `Suspicious ${i + 1}`,
    riskLevel: "suspicious" as const,
    transactionCount: 15 + i * 2,
    totalVolume: 500000 + i * 100000,
    daysActive: 45 + i * 10,
    linkedFlaggedCount: 1,
  })),

  // Clean
  ...Array.from({ length: 16 }).map((_, i) => ({
    id: `AC-CLEAN-${(i + 1).toString().padStart(2, "0")}`,
    label: `Clean ${i + 1}`,
    riskLevel: "clean" as const,
    transactionCount: 5 + i * 3,
    totalVolume: 20000 + i * 5000,
    daysActive: 365 + i * 30,
    linkedFlaggedCount: 0,
  })),
];

export const mockEdges: GraphEdge[] = [
  // Mule chain edges
  { id: "e1-2", source: "AC-MULE-01", target: "AC-MULE-02", amount: 1200000, timestamp: new Date().toISOString(), animated: true },
  { id: "e2-3", source: "AC-MULE-02", target: "AC-MULE-03", amount: 1150000, timestamp: new Date().toISOString(), animated: true },
  { id: "e3-4", source: "AC-MULE-03", target: "AC-MULE-04", amount: 1050000, timestamp: new Date().toISOString(), animated: true },
  { id: "e4-5", source: "AC-MULE-04", target: "AC-MULE-05", amount: 950000, timestamp: new Date().toISOString(), animated: true },
  { id: "e5-6", source: "AC-MULE-05", target: "AC-MULE-06", amount: 850000, timestamp: new Date().toISOString(), animated: true },
  
  // Some random edges
  { id: "er-1", source: "AC-SUSP-01", target: "AC-MULE-01", amount: 50000, timestamp: new Date().toISOString(), animated: false },
  { id: "er-2", source: "AC-CLEAN-01", target: "AC-SUSP-02", amount: 1200, timestamp: new Date().toISOString(), animated: false },
];
