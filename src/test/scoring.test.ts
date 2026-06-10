import { describe, expect, it } from "vitest";
import { sampleThreads } from "../data/sampleThreads";
import { scoreThread, scoreThreads } from "../lib/scoring";

const byId = (id: string) => sampleThreads.find((thread) => thread.id === id)!;

describe("scoreThread", () => {
  it("ranks an unanswered VIP client deadline as critical", () => {
    const result = scoreThread(byId("t-010"));

    expect(result.level).toBe("critical");
    expect(result.score).toBe(96);
    expect(result.reasons).toContain("High-value relationship");
    expect(result.reasons.some((reason) => reason.includes("Deadline is today"))).toBe(true);
  });

  it("penalizes waiting-on-them threads", () => {
    const result = scoreThread(byId("t-005"));

    expect(result.level).toBe("low");
    expect(result.score).toBeLessThan(20);
    expect(result.reasons).toContain("You already replied; waiting on them");
  });

  it("keeps closed threads low priority", () => {
    const result = scoreThread(byId("t-006"));

    expect(result.score).toBeLessThan(20);
    expect(result.reasons).toContain("Thread is already closed");
  });

  it("boosts older unanswered questions over fresh low-importance ones", () => {
    const older = scoreThread(byId("t-007"));
    const fresh = scoreThread(byId("t-009"));

    expect(older.score).toBeGreaterThan(fresh.score);
  });
});

describe("scoreThreads", () => {
  it("sorts threads by urgency descending", () => {
    const results = scoreThreads(sampleThreads);

    expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
    expect(results[0].thread.status).toBe("needs_reply");
  });

  it("keeps demo scores spread below a perfect 100", () => {
    const scores = scoreThreads(sampleThreads).map((result) => result.score);

    expect(scores[0]).toBe(96);
    expect(scores).not.toContain(100);
    expect(scores.some((score) => score >= 85 && score < 96)).toBe(true);
    expect(scores.some((score) => score >= 60 && score < 80)).toBe(true);
    expect(scores.some((score) => score > 0 && score < 20)).toBe(true);
  });
});
