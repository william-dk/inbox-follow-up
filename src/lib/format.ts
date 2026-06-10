import { DEMO_NOW } from "../data/sampleThreads";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric"
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit"
});

export function hoursBetween(fromIso: string, toIso = DEMO_NOW): number {
  const from = new Date(fromIso).getTime();
  const to = new Date(toIso).getTime();
  return Math.max(0, Math.round((to - from) / 36_000) / 100);
}

export function formatWaitingTime(hours: number): string {
  if (hours < 1) return "Just now";
  const totalHours = Math.round(hours);
  if (totalHours < 24) return `${totalHours}h waiting`;
  const days = Math.floor(totalHours / 24);
  const remainingHours = totalHours % 24;
  return remainingHours > 0 ? `${days}d ${remainingHours}h waiting` : `${days}d waiting`;
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return `${dateFormatter.format(date)} at ${timeFormatter.format(date)}`;
}

export function formatDeadline(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T12:00:00`));
}
