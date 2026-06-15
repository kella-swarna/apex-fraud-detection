export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  amount: number; // in INR paise
  receiverAccount: string; // masked "SBIN-****9821"
  receiverBank: string;
  channel: "mobile" | "web" | "branch";
  timestamp: string; // ISO string
  behavioralScore: number; // 0.00–1.00
  networkScore: number; // 0.00–1.00
  compositeRisk: number; // weighted fusion
  status: "safe" | "review" | "blocked" | "approved";
  typology: "impersonation" | "investment" | "romance" | "purchase" | "unknown";
  flagReasons: string[];
  sessionId: string;
}

export interface Alert {
  id: string;
  transactionId: string;
  customerId: string;
  amount: number;
  riskScore: number;
  riskLevel: "high" | "medium" | "low";
  timestamp: string;
  tag: "New Beneficiary" | "Mule Ring Linked" | "Session Anomaly" | "Time Anomaly";
}

export interface AccountNode {
  id: string;
  label: string;
  riskLevel: "flagged" | "suspicious" | "clean" | "unknown";
  transactionCount: number;
  totalVolume: number;
  daysActive: number;
  linkedFlaggedCount: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  amount: number;
  timestamp: string;
  animated: boolean;
}

export interface SessionEvent {
  type: string; // "login" | "dashboard_view" | "transfer_page" | etc.
  timestamp: string;
  dwell: number; // seconds
  anomalous: boolean;
}

export interface BehavioralProfile {
  userId: string;
  sessionEvents: SessionEvent[];
  historicalAvgAmount: number;
  currentAmount: number;
  usualHour: string;
  currentHour: string;
  knownPayees: number;
  behavioralScore: number;
  typologyBreakdown: { impersonation: number; investment: number; other: number };
}

export interface CaseAction {
  action: "approved" | "blocked" | "review";
  analystId: string;
  timestamp: string;
  note: string;
}
