import type { Thread } from "../types";

export const DEMO_NOW = "2026-06-10T09:00:00-04:00";

export const sampleThreads: Thread[] = [
  {
    id: "t-001",
    subject: "Q3 rollout timeline and launch owner",
    participants: ["Maya Chen", "You"],
    owner: "client",
    status: "needs_reply",
    lastMessageAt: "2026-06-06T15:12:00-04:00",
    lastMessageFrom: "Maya Chen",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: true,
      deadlineAt: "2026-06-11",
      sentiment: "concerned",
      importance: "high",
      relationship: "vip",
      topic: "proposal"
    },
    messages: [
      {
        id: "m-001-a",
        from: "You",
        at: "2026-06-05T10:03:00-04:00",
        direction: "outbound",
        body: "I can send an updated rollout timeline after I check capacity with the implementation team."
      },
      {
        id: "m-001-b",
        from: "Maya Chen",
        at: "2026-06-06T15:12:00-04:00",
        direction: "inbound",
        body: "Thanks. Can you confirm the launch owner and whether the July 8 date is still realistic? Our leadership review is Thursday."
      }
    ]
  },
  {
    id: "t-002",
    subject: "Interview availability for Staff PM role",
    participants: ["Jordan Lee", "You"],
    owner: "recruiter",
    status: "needs_reply",
    lastMessageAt: "2026-06-09T12:30:00-04:00",
    lastMessageFrom: "Jordan Lee",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: false,
      sentiment: "positive",
      importance: "medium",
      relationship: "active",
      topic: "hiring"
    },
    messages: [
      {
        id: "m-002-a",
        from: "Jordan Lee",
        at: "2026-06-09T12:30:00-04:00",
        direction: "inbound",
        body: "The team enjoyed your portfolio. Are you free for a 45-minute follow-up on Friday or Monday?"
      }
    ]
  },
  {
    id: "t-003",
    subject: "Invoice 1842 clarification",
    participants: ["Nora Patel", "You"],
    owner: "vendor",
    status: "needs_reply",
    lastMessageAt: "2026-06-08T08:20:00-04:00",
    lastMessageFrom: "Nora Patel",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: true,
      deadlineAt: "2026-06-12",
      sentiment: "neutral",
      importance: "medium",
      relationship: "active",
      topic: "payment"
    },
    messages: [
      {
        id: "m-003-a",
        from: "Nora Patel",
        at: "2026-06-08T08:20:00-04:00",
        direction: "inbound",
        body: "Could you confirm whether line item 4 should be billed to Marketing or Product before we close the June statement?"
      }
    ]
  },
  {
    id: "t-004",
    subject: "API error reports after yesterday's deploy",
    participants: ["Theo Ramirez", "You"],
    owner: "client",
    status: "needs_reply",
    lastMessageAt: "2026-06-10T06:45:00-04:00",
    lastMessageFrom: "Theo Ramirez",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: false,
      sentiment: "urgent",
      importance: "high",
      relationship: "vip",
      topic: "support"
    },
    messages: [
      {
        id: "m-004-a",
        from: "Theo Ramirez",
        at: "2026-06-10T06:45:00-04:00",
        direction: "inbound",
        body: "We are seeing a spike in 500s since the deploy. Can someone confirm whether rollback is recommended?"
      }
    ]
  },
  {
    id: "t-005",
    subject: "Partnership one-pager edits",
    participants: ["Ari Morgan", "You"],
    owner: "partner",
    status: "waiting_on_them",
    lastMessageAt: "2026-06-07T17:40:00-04:00",
    lastMessageFrom: "You",
    lastMessageDirection: "outbound",
    signals: {
      hasQuestion: false,
      hasDeadline: false,
      sentiment: "neutral",
      importance: "medium",
      relationship: "active",
      topic: "partnership"
    },
    messages: [
      {
        id: "m-005-a",
        from: "You",
        at: "2026-06-07T17:40:00-04:00",
        direction: "outbound",
        body: "I added the positioning notes and left two comments where I need your numbers."
      }
    ]
  },
  {
    id: "t-006",
    subject: "Design review notes",
    participants: ["Priya Shah", "You"],
    owner: "internal",
    status: "closed",
    lastMessageAt: "2026-06-05T13:18:00-04:00",
    lastMessageFrom: "Priya Shah",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: false,
      hasDeadline: false,
      sentiment: "positive",
      importance: "low",
      relationship: "active",
      topic: "internal"
    },
    messages: [
      {
        id: "m-006-a",
        from: "Priya Shah",
        at: "2026-06-05T13:18:00-04:00",
        direction: "inbound",
        body: "Looks good from design. Closing this out unless anything changes."
      }
    ]
  },
  {
    id: "t-007",
    subject: "Customer advisory board invite",
    participants: ["Elena Garcia", "You"],
    owner: "client",
    status: "needs_reply",
    lastMessageAt: "2026-06-04T09:05:00-04:00",
    lastMessageFrom: "Elena Garcia",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: false,
      sentiment: "positive",
      importance: "high",
      relationship: "vip",
      topic: "scheduling"
    },
    messages: [
      {
        id: "m-007-a",
        from: "Elena Garcia",
        at: "2026-06-04T09:05:00-04:00",
        direction: "inbound",
        body: "Would you be willing to join our advisory board session next month and share the roadmap preview?"
      }
    ]
  },
  {
    id: "t-008",
    subject: "Security questionnaire follow-up",
    participants: ["Samir Das", "You"],
    owner: "client",
    status: "waiting_on_them",
    lastMessageAt: "2026-06-09T16:15:00-04:00",
    lastMessageFrom: "You",
    lastMessageDirection: "outbound",
    signals: {
      hasQuestion: false,
      hasDeadline: true,
      deadlineAt: "2026-06-14",
      sentiment: "neutral",
      importance: "high",
      relationship: "active",
      topic: "proposal"
    },
    messages: [
      {
        id: "m-008-a",
        from: "You",
        at: "2026-06-09T16:15:00-04:00",
        direction: "outbound",
        body: "I uploaded the completed questionnaire and highlighted the two answers that need your security team's confirmation."
      }
    ]
  },
  {
    id: "t-009",
    subject: "Coffee chat next week?",
    participants: ["Lena Brooks", "You"],
    owner: "partner",
    status: "needs_reply",
    lastMessageAt: "2026-06-09T19:50:00-04:00",
    lastMessageFrom: "Lena Brooks",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: false,
      sentiment: "positive",
      importance: "low",
      relationship: "cold",
      topic: "scheduling"
    },
    messages: [
      {
        id: "m-009-a",
        from: "Lena Brooks",
        at: "2026-06-09T19:50:00-04:00",
        direction: "inbound",
        body: "I liked your talk last month. Any chance you have time for a quick coffee chat next week?"
      }
    ]
  },
  {
    id: "t-010",
    subject: "Renewal pricing options",
    participants: ["Grace Kim", "You"],
    owner: "client",
    status: "needs_reply",
    lastMessageAt: "2026-06-07T11:10:00-04:00",
    lastMessageFrom: "Grace Kim",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: true,
      deadlineAt: "2026-06-10",
      sentiment: "concerned",
      importance: "high",
      relationship: "vip",
      topic: "proposal"
    },
    messages: [
      {
        id: "m-010-a",
        from: "Grace Kim",
        at: "2026-06-07T11:10:00-04:00",
        direction: "inbound",
        body: "Can you send the two renewal options today? Finance is concerned about the increase and needs a clear comparison."
      }
    ]
  },
  {
    id: "t-011",
    subject: "Team offsite catering headcount",
    participants: ["Marcus Green", "You"],
    owner: "internal",
    status: "needs_reply",
    lastMessageAt: "2026-06-08T14:00:00-04:00",
    lastMessageFrom: "Marcus Green",
    lastMessageDirection: "inbound",
    signals: {
      hasQuestion: true,
      hasDeadline: true,
      deadlineAt: "2026-06-13",
      sentiment: "neutral",
      importance: "low",
      relationship: "active",
      topic: "internal"
    },
    messages: [
      {
        id: "m-011-a",
        from: "Marcus Green",
        at: "2026-06-08T14:00:00-04:00",
        direction: "inbound",
        body: "Can you confirm whether your group needs vegetarian meals for the offsite?"
      }
    ]
  },
  {
    id: "t-012",
    subject: "Beta feedback recap",
    participants: ["Iris Wong", "You"],
    owner: "partner",
    status: "closed",
    lastMessageAt: "2026-06-03T16:25:00-04:00",
    lastMessageFrom: "You",
    lastMessageDirection: "outbound",
    signals: {
      hasQuestion: false,
      hasDeadline: false,
      sentiment: "positive",
      importance: "medium",
      relationship: "active",
      topic: "partnership"
    },
    messages: [
      {
        id: "m-012-a",
        from: "You",
        at: "2026-06-03T16:25:00-04:00",
        direction: "outbound",
        body: "Thanks for the beta notes. I added them to the launch tracker and marked the thread complete."
      }
    ]
  }
];
