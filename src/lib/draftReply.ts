import type { Thread } from "../types";
import { formatDeadline } from "./format";

function greeting(thread: Thread): string {
  const firstParticipant = thread.participants.find((name) => name !== "You") ?? thread.lastMessageFrom;
  return `Hi ${firstParticipant.split(" ")[0]},`;
}

function closing(): string {
  return "Best,\nYou";
}

export function generateDraftReply(thread: Thread): string {
  if (thread.status === "closed") {
    return `${greeting(thread)}\n\nThanks again for closing the loop here. I do not have any further updates right now, but I will reopen this thread if anything changes.\n\n${closing()}`;
  }

  if (thread.status === "waiting_on_them") {
    return `${greeting(thread)}\n\nJust checking in on this when you have a chance. I am happy to clarify anything from my last note or help move the next step forward.\n\n${closing()}`;
  }

  const deadlineLine = thread.signals.deadlineAt
    ? ` I see the ${formatDeadline(thread.signals.deadlineAt)} deadline and will keep the next step moving.`
    : "";

  if (thread.signals.topic === "scheduling") {
    return `${greeting(thread)}\n\nThanks for reaching out. I can make time this week and would be glad to connect. A couple of windows that work for me are Tuesday afternoon or Thursday morning.${deadlineLine}\n\n${closing()}`;
  }

  if (thread.signals.topic === "support") {
    return `${greeting(thread)}\n\nThanks for flagging this. I am looking into the issue now and will confirm the recommended next step shortly. If rollback is needed, I will include the owner, timing, and customer impact.${deadlineLine}\n\n${closing()}`;
  }

  if (thread.signals.topic === "payment") {
    return `${greeting(thread)}\n\nThanks for the note. I will confirm the correct billing owner and send you a clean answer so the statement can be closed without delay.${deadlineLine}\n\n${closing()}`;
  }

  if (thread.signals.topic === "hiring") {
    return `${greeting(thread)}\n\nThanks for the update. I would be happy to continue the conversation. A couple of windows that work for me are Friday morning or Monday afternoon.${deadlineLine}\n\n${closing()}`;
  }

  return `${greeting(thread)}\n\nThanks for the follow-up. I will send a concise update with the answer, owner, and next step so everyone is aligned.${deadlineLine}\n\n${closing()}`;
}
