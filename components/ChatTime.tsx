"use client";

import { useSyncExternalStore } from "react";

/* Shared by both chats: the time under a bubble, in the visitor's own clock
   (for example "10:54 PM"). Times only render in the browser, so the server
   HTML and the first client render always match. */

const noop = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function ChatTime({ at }: { at?: number }) {
  const hydrated = useHydrated();
  /* Before hydration, an empty line of the same height keeps bubbles from jumping. */
  if (!hydrated || !at) return <span className="msg-time" aria-hidden="true">&nbsp;</span>;
  const d = new Date(at);
  return (
    <time className="msg-time" dateTime={d.toISOString()}>
      {d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
    </time>
  );
}

type ChatReply = { reply: string; team?: string; handoff?: boolean };

/* Posts the conversation to /api/chat. mode picks how the demo answers. */
export async function askChat(messages: { role: "user" | "assistant"; content: string }[], mode?: string): Promise<ChatReply> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, mode }),
    });
    const data = (await res.json()) as Partial<ChatReply>;
    return { reply: data.reply || "Sorry, something went wrong. The team can help below.", team: data.team, handoff: data.handoff };
  } catch {
    return { reply: "I couldn't reach the server. The team can help below." };
  }
}
