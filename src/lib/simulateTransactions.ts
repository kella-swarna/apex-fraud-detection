import { Transaction } from "../types";
import { mockTransactions } from "../data/mockTransactions";
import { calculateCompositeRisk, generateFlagReasons } from "./riskEngine";

export function startSimulator(callback: (txn: Transaction) => void): () => void {
  const interval = setInterval(() => {
    const randomBase = mockTransactions[Math.floor(Math.random() * mockTransactions.length)];
    const newTxn: Transaction = {
      ...randomBase,
      id: `TXN-LIVE-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
      amount: Math.floor(Math.random() * 500000) + 1000,
      behavioralScore: Math.random(),
      networkScore: Math.random(),
      status: "review",
    };

    newTxn.compositeRisk = calculateCompositeRisk(newTxn);
    newTxn.flagReasons = generateFlagReasons(newTxn);

    callback(newTxn);
  }, 3000);

  return () => clearInterval(interval);
}
