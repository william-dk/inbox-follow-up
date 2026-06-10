import { useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { sampleThreads } from "./data/sampleThreads";
import { generateDraftReply } from "./lib/draftReply";
import { formatDateTime, formatWaitingTime } from "./lib/format";
import { scoreThreads } from "./lib/scoring";
import type { ScoredThread, ThreadStatus, UrgencyLevel } from "./types";

const rankedSeedThreads = scoreThreads(sampleThreads);

const statusLabels: Record<ThreadStatus | "all", string> = {
  all: "All",
  needs_reply: "Needs Reply",
  waiting_on_them: "Waiting",
  closed: "Closed"
};

const levelLabels: Record<UrgencyLevel, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low"
};

function App() {
  const [statusFilter, setStatusFilter] = useState<ThreadStatus | "all">("all");
  const [selectedId, setSelectedId] = useState(rankedSeedThreads[0].thread.id);
  const [copied, setCopied] = useState(false);
  const draftRef = useRef<HTMLTextAreaElement>(null);

  const scoredThreads = useMemo(() => rankedSeedThreads, []);
  const filteredThreads = scoredThreads.filter(
    (item) => statusFilter === "all" || item.thread.status === statusFilter
  );
  const selected = filteredThreads.find((item) => item.thread.id === selectedId) ?? filteredThreads[0] ?? scoredThreads[0];
  const draft = generateDraftReply(selected.thread);
  const needsReplyCount = scoredThreads.filter((item) => item.thread.status === "needs_reply").length;
  const criticalCount = scoredThreads.filter((item) => item.level === "critical").length;
  const waitingItems = scoredThreads.filter((item) => item.thread.status === "needs_reply");
  const averageWaitDays =
    waitingItems.reduce((total, item) => total + item.waitingHours / 24, 0) / Math.max(1, waitingItems.length);

  function selectThread(item: ScoredThread) {
    setSelectedId(item.thread.id);
    setCopied(false);
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
    } catch {
      draftRef.current?.focus();
      draftRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Local demo inbox</p>
          <h1>Inbox Follow-Up</h1>
          <p className="subtitle">Turns your inbox into an action-ranked follow-up queue.</p>
        </div>
        <section className="stats" aria-label="Inbox summary">
          <Stat label="Need reply" value={needsReplyCount.toString()} />
          <Stat label="Critical" value={criticalCount.toString()} />
          <Stat label="Avg wait" value={`${averageWaitDays.toFixed(1)}d`} />
        </section>
      </header>

      <section className="workspace">
        <aside className="thread-column" aria-label="Ranked threads">
          <div className="filter-row" aria-label="Status filters">
            {(Object.keys(statusLabels) as Array<ThreadStatus | "all">).map((status) => (
              <button
                className={statusFilter === status ? "filter active" : "filter"}
                key={status}
                onClick={() => setStatusFilter(status)}
                type="button"
              >
                {statusLabels[status]}
              </button>
            ))}
          </div>

          <div className="list-header">
            <span>Ranked follow-ups</span>
            <strong>{filteredThreads.length}</strong>
          </div>

          <div className="thread-list">
            {filteredThreads.map((item) => (
              <button
                className={item.thread.id === selected.thread.id ? "thread-card selected" : "thread-card"}
                key={item.thread.id}
                onClick={() => selectThread(item)}
                type="button"
              >
                <div className="thread-card-top">
                  <UrgencyBadge level={item.level} />
                  <span className="score">{item.score}</span>
                </div>
                <h2>{item.thread.subject}</h2>
                <p className="meta">
                  {item.thread.lastMessageFrom} - {formatWaitingTime(item.waitingHours)}
                </p>
                <p className="reason-preview">{item.previewReason}</p>
              </button>
            ))}
          </div>
        </aside>

        <ThreadDetail item={selected} draft={draft} copied={copied} draftRef={draftRef} onCopy={copyDraft} />
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function UrgencyBadge({ level }: { level: UrgencyLevel }) {
  return <span className={`urgency ${level}`}>{levelLabels[level]}</span>;
}

function ThreadDetail({
  item,
  draft,
  copied,
  draftRef,
  onCopy
}: {
  item: ScoredThread;
  draft: string;
  copied: boolean;
  draftRef: RefObject<HTMLTextAreaElement | null>;
  onCopy: () => void;
}) {
  return (
    <section className="detail-panel" aria-label="Selected thread detail">
      <div className="detail-heading">
        <div>
          <p className="eyebrow">{statusLabels[item.thread.status]}</p>
          <h2>{item.thread.subject}</h2>
          <p className="meta">
            {item.thread.participants.join(", ")} - Last message {formatDateTime(item.thread.lastMessageAt)}
          </p>
        </div>
        <div className="score-tile">
          <span>Urgency</span>
          <strong>{item.score}</strong>
          <UrgencyBadge level={item.level} />
        </div>
      </div>

      <section className="detail-section">
        <h3>Why this rank</h3>
        <ul className="reason-list">
          {item.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </section>

      <section className="detail-section next-action">
        <h3>Suggested next action</h3>
        <p>{item.suggestedAction}</p>
      </section>

      <section className="detail-section">
        <h3>Thread</h3>
        <div className="timeline">
          {item.thread.messages.map((message) => (
            <article className={`message ${message.direction}`} key={message.id}>
              <div>
                <strong>{message.from}</strong>
                <span>{formatDateTime(message.at)}</span>
              </div>
              <p>{message.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section draft-section">
        <div className="draft-header">
          <h3>Draft reply</h3>
          <button className="copy-button" onClick={onCopy} type="button">
            {copied ? "Copied" : "Copy draft"}
          </button>
        </div>
        <textarea aria-label="Generated draft reply" readOnly ref={draftRef} value={draft} />
      </section>
    </section>
  );
}

export default App;
