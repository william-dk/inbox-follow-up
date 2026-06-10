export type ThreadStatus = "needs_reply" | "waiting_on_them" | "closed";
export type MessageDirection = "inbound" | "outbound";
export type Sentiment = "neutral" | "positive" | "concerned" | "urgent";
export type Importance = "low" | "medium" | "high";
export type Relationship = "cold" | "active" | "vip";

export type Message = {
  id: string;
  from: string;
  at: string;
  direction: MessageDirection;
  body: string;
};

export type Thread = {
  id: string;
  subject: string;
  participants: string[];
  owner: "client" | "partner" | "recruiter" | "vendor" | "internal";
  status: ThreadStatus;
  lastMessageAt: string;
  lastMessageFrom: string;
  lastMessageDirection: MessageDirection;
  messages: Message[];
  signals: {
    hasQuestion: boolean;
    hasDeadline: boolean;
    deadlineAt?: string;
    sentiment: Sentiment;
    importance: Importance;
    relationship: Relationship;
    topic: "scheduling" | "proposal" | "support" | "payment" | "hiring" | "partnership" | "internal";
  };
};

export type UrgencyLevel = "critical" | "high" | "medium" | "low";

export type ScoredThread = {
  thread: Thread;
  score: number;
  level: UrgencyLevel;
  reasons: string[];
  previewReason: string;
  suggestedAction: string;
  waitingHours: number;
};
