import { Transaction } from "../types";
import { calculateCompositeRisk, generateFlagReasons } from "../lib/riskEngine";

const banks = ["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB", "Bank of Baroda"];
const typologies: Transaction["typology"][] = ["impersonation", "investment", "romance", "purchase", "unknown"];
const channels: Transaction["channel"][] = ["mobile", "web", "branch"];

export const mockTransactions: Transaction[] = Array.from({ length: 50 }).map((_, i) => {
  const id = `TXN-2024-${(9821 + i).toString().padStart(6, "0")}`;
  const amount = [250000, 1500000, 8500000, 25000000, 45000, 120000, 500000][i % 7];
  const behavioralScore = ((i * 13) % 100) / 100;
  const networkScore = ((i * 17) % 100) / 100;
  
  let status: Transaction["status"] = "safe";
  if (i < 20) status = "safe";
  else if (i < 35) status = "review";
  else if (i < 45) status = "blocked";
  else status = "approved";

  const typology = i < 5 ? "impersonation" : typologies[i % 5];
  
  const txn: Transaction = {
    id,
    customerId: `CX-${(2847 + i).toString().padStart(6, "0")}`,
    customerName: `Customer ${i + 1}`,
    amount,
    receiverAccount: `${["SBIN", "HDFC", "ICIC"][i % 3]}-****${(9000 + i)}`,
    receiverBank: banks[i % banks.length],
    channel: channels[i % 3],
    timestamp: new Date(Date.now() - i * 3600000).toISOString(),
    behavioralScore,
    networkScore,
    compositeRisk: 0, // placeholder
    status,
    typology,
    flagReasons: [],
    sessionId: `SESS-${(1000 + i).toString()}`,
  };

  txn.compositeRisk = calculateCompositeRisk(txn);
  txn.flagReasons = generateFlagReasons(txn);
  
  return txn;
});
