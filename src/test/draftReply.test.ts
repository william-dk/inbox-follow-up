import { describe, expect, it } from "vitest";
import { sampleThreads } from "../data/sampleThreads";
import { generateDraftReply } from "../lib/draftReply";

const byId = (id: string) => sampleThreads.find((thread) => thread.id === id)!;

describe("generateDraftReply", () => {
  it("generates a scheduling reply with availability", () => {
    const draft = generateDraftReply(byId("t-002"));

    expect(draft).toContain("Hi Jordan");
    expect(draft).toContain("A couple of windows");
  });

  it("acknowledges deadlines when present", () => {
    const draft = generateDraftReply(byId("t-010"));

    expect(draft).toContain("Jun 10 deadline");
  });

  it("generates a gentle follow-up for waiting-on-them threads", () => {
    const draft = generateDraftReply(byId("t-005"));

    expect(draft).toContain("Just checking in");
  });

  it("does not pretend closed threads need action", () => {
    const draft = generateDraftReply(byId("t-006"));

    expect(draft).toContain("do not have any further updates");
  });
});
