import { Alert } from "../types";
import { mockTransactions } from "./mockTransactions";
import { getRiskLevel } from "../lib/riskEngine";

const highRiskTransactions = mockTransactions
  .filter(t => t.compositeRisk > 0.45)
  .sort((a, b) => b.compositeRisk - a.compositeRisk)
  .slice(0, 20);

const tags: Alert["tag"][] = ["Mule Ring Linked", "Session Anomaly", "New Beneficiary"];

export const mockAlerts: Alert[] = highRiskTransactions.map((t, i) => ({
  id: `ALR-${1000 + i}`,
  transactionId: t.id,
  customerId: t.customerId,
  amount: t.amount,
  riskScore: t.compositeRisk,
  riskLevel: getRiskLevel(t.compositeRisk) as "high" | "medium",
  timestamp: new Date(Date.now() - (i * 600000)).toISOString(),
  tag: i < 8 ? "Mule Ring Linked" : i < 14 ? "Session Anomaly" : "New Beneficiary",
}));
