import { DEMO_NOW } from "../data/sampleThreads";
import type { ScoredThread, Thread, UrgencyLevel } from "../types";
import { formatDeadline, hoursBetween } from "./format";

function agePoints(hours: number): number {
  if (hours < 12) return 5;
  if (hours < 24) return 10;
  if (hours < 48) return 14;
  if (hours < 96) return 16;
  return 18;
}

function levelForScore(score: number): UrgencyLevel {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 35) return "medium";
  return "low";
}

function deadlineDays(thread: Thread, nowIso: string): number | undefined {
  if (!thread.signals.deadlineAt) return undefined;
  const todayKey = nowIso.slice(0, 10);
  const today = new Date(`${todayKey}T12:00:00`);
  const deadline = new Date(`${thread.signals.deadlineAt}T12:00:00`);
  return Math.round((deadline.getTime() - today.getTime()) / 86_400_000);
}

function deadlinePoints(days: number | undefined): number {
  if (days === undefined) return 0;
  if (days <= 0) return 17;
  if (days === 1) return 10;
  if (days <= 3) return 9;
  return 7;
}

function deadlineReason(thread: Thread, nowIso: string): string {
  if (!thread.signals.deadlineAt) return "Deadline mentioned";
  const days = deadlineDays(thread, nowIso) ?? 0;
  if (days <= 0) return `Deadline is today (${formatDeadline(thread.signals.deadlineAt)})`;
  if (days === 1) return `Deadline is tomorrow (${formatDeadline(thread.signals.deadlineAt)})`;
  return `Deadline is in ${days} days (${formatDeadline(thread.signals.deadlineAt)})`;
}

function distinctiveReason(thread: Thread, reasons: string[], waitingHours: number, nowIso: string): string {
  if (thread.signals.deadlineAt) {
    return deadlineReason(thread, nowIso);
  }
  if (thread.signals.sentiment === "concerned") return "Concerned tone needs a careful reply";
  if (thread.signals.sentiment === "urgent") return "Urgent customer support signal";
  if (thread.signals.topic === "hiring") return "Recruiter is waiting on availability";
  if (thread.signals.topic === "payment") return "Invoice blocker needs clarification";
  if (thread.signals.relationship === "vip") return "High-value relationship";
  if (waitingHours >= 48) {
    return `Thread has waited ${Math.floor(waitingHours / 24)} days`;
  }
  if (thread.signals.hasQuestion) return "Message asks a direct question";
  return reasons[0] ?? "Thread is active";
}

export function scoreThread(thread: Thread, nowIso = DEMO_NOW): ScoredThread {
  let score = 0;
  const reasons: string[] = [];
  const waitingHours = hoursBetween(thread.lastMessageAt, nowIso);

  if (thread.lastMessageDirection === "inbound" && thread.status === "needs_reply") {
    score += 24;
    reasons.push("Latest message is inbound and needs your reply");
  }

  if (thread.signals.hasQuestion) {
    score += 14;
    reasons.push("Message asks a direct question");
  }

  if (thread.signals.hasDeadline) {
    score += deadlinePoints(deadlineDays(thread, nowIso));
    reasons.push(deadlineReason(thread, nowIso));
  }

  const age = agePoints(waitingHours);
  score += age;
  if (waitingHours >= 24) {
    reasons.push(`Thread has waited ${Math.floor(waitingHours / 24)} day${Math.floor(waitingHours / 24) === 1 ? "" : "s"}`);
  } else {
    reasons.push("Thread is recent but still active");
  }

  if (thread.signals.relationship === "vip") {
    score += 11;
    reasons.push("High-value relationship");
  }

  if (thread.signals.relationship === "cold") {
    score -= 5;
    reasons.push("Cold relationship");
  }

  if (thread.signals.importance === "high") {
    score += 8;
    reasons.push("Marked high importance");
  }

  if (thread.signals.sentiment === "urgent" || thread.signals.sentiment === "concerned") {
    score += 8;
    reasons.push(thread.signals.sentiment === "urgent" ? "Urgent tone detected" : "Concerned tone detected");
  }

  if (thread.signals.topic === "hiring") {
    score += 4;
    reasons.push("Recruiter is waiting on availability");
  }

  if (thread.status === "waiting_on_them") {
    score -= 10;
    reasons.push("You already replied; waiting on them");
  }

  if (thread.status === "closed") {
    score -= 45;
    reasons.push("Thread is already closed");
  }

  score = Math.max(0, Math.min(96, score));
  const previewReason = distinctiveReason(thread, reasons, waitingHours, nowIso);

  return {
    thread,
    score,
    level: levelForScore(score),
    reasons,
    previewReason,
    suggestedAction: suggestedActionFor(thread, score),
    waitingHours
  };
}

export function scoreThreads(threads: Thread[], nowIso = DEMO_NOW): ScoredThread[] {
  return threads
    .map((thread) => scoreThread(thread, nowIso))
    .sort((a, b) => b.score - a.score || a.thread.subject.localeCompare(b.thread.subject));
}

function suggestedActionFor(thread: Thread, score: number): string {
  if (thread.status === "closed") return "No action needed. Keep this closed unless a new message arrives.";
  if (thread.status === "waiting_on_them") return "No immediate reply needed. Consider a gentle follow-up if it remains idle.";
  if (score >= 80) return "Reply today with a clear answer, owner, and next step.";
  if (thread.signals.topic === "scheduling") return "Send availability and make it easy for them to choose a time.";
  if (thread.signals.hasDeadline) return "Acknowledge the deadline and confirm what you will send next.";
  return "Send a concise reply that answers the open question.";
}
