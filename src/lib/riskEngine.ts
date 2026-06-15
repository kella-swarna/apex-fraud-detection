import { Transaction } from "../types";

export function calculateCompositeRisk(transaction: Transaction): number {
  let base = transaction.behavioralScore * 0.45 + transaction.networkScore * 0.55;
  if (transaction.flagReasons.includes("Mule Ring Linked")) base += 0.08;
  if (transaction.flagReasons.includes("Time Anomaly")) base += 0.04;
  if (transaction.amount > 10000000) base += 0.05; // 1 Lac INR in paise
  if (transaction.typology === "impersonation") base += 0.06;
  return Number(Math.min(base, 1.0).toFixed(2));
}

export function getRiskLevel(score: number): "high" | "medium" | "low" {
  if (score >= 0.75) return "high";
  if (score >= 0.45) return "medium";
  return "low";
}

export function generateFlagReasons(transaction: Transaction): string[] {
  const reasons: string[] = [];
  
  if (transaction.networkScore > 0.7) {
    reasons.push("Receiving account linked to flagged mule network");
  }
  
  if (transaction.behavioralScore > 0.7) {
    reasons.push("Session dwell time exceeded 3σ of customer baseline");
  }

  if (transaction.amount > 500000) { // Example threshold
    reasons.push("Amount is significantly above customer's 90-day average");
  }

  if (transaction.id.endsWith("0")) { // Mock logic for time
    reasons.push("Payment initiated at unusual hour (02:14 AM)");
  }

  if (transaction.typology === "impersonation") {
    reasons.push("First payment to this beneficiary");
    reasons.push("Rapid beneficiary addition followed by immediate transfer");
  }

  return reasons;
}
