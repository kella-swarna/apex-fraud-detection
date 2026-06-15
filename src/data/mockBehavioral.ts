import { BehavioralProfile } from "../types";

export const mockBehavioral: BehavioralProfile[] = [
  {
    userId: "CX-002847",
    sessionEvents: [
      { type: "login", timestamp: "2024-05-02T10:00:00Z", dwell: 2, anomalous: false },
      { type: "dashboard_view", timestamp: "2024-05-02T10:00:02Z", dwell: 15, anomalous: false },
      { type: "transfer_page", timestamp: "2024-05-02T10:00:17Z", dwell: 120, anomalous: true },
      { type: "help_center", timestamp: "2024-05-02T10:02:17Z", dwell: 45, anomalous: true },
      { type: "transfer_confirm", timestamp: "2024-05-02T10:03:02Z", dwell: 5, anomalous: false },
    ],
    historicalAvgAmount: 1500000,
    currentAmount: 14500000,
    usualHour: "11AM–3PM",
    currentHour: "02:14 AM",
    knownPayees: 4,
    behavioralScore: 0.82,
    typologyBreakdown: { impersonation: 74, investment: 15, other: 11 },
  },
  {
    userId: "CX-002848",
    sessionEvents: [
      { type: "login", timestamp: "2024-05-02T14:30:00Z", dwell: 5, anomalous: false },
      { type: "dashboard_view", timestamp: "2024-05-02T14:30:05Z", dwell: 30, anomalous: false },
      { type: "transfer_page", timestamp: "2024-05-02T14:30:35Z", dwell: 20, anomalous: false },
      { type: "transfer_confirm", timestamp: "2024-05-02T14:30:55Z", dwell: 8, anomalous: false },
    ],
    historicalAvgAmount: 5000,
    currentAmount: 4800,
    usualHour: "2PM–6PM",
    currentHour: "2:30 PM",
    knownPayees: 12,
    behavioralScore: 0.05,
    typologyBreakdown: { impersonation: 2, investment: 1, other: 97 },
  },
  // Add 3 more simple ones...
  ...Array.from({ length: 3 }).map((_, i) => ({
    userId: `CX-00284${i + 9}`,
    sessionEvents: [],
    historicalAvgAmount: 10000,
    currentAmount: 10000,
    usualHour: "9AM–5PM",
    currentHour: "10:00 AM",
    knownPayees: 5,
    behavioralScore: 0.1,
    typologyBreakdown: { impersonation: 10, investment: 10, other: 80 },
  }))
];
