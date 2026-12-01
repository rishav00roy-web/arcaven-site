"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK_CALL_HREF } from "@/lib/site";

/* The site's AI chat: a quiet button in the corner that opens a small panel.
   Answers come from /api/chat (Groq, server-side). A person is always one
   tap away: the trial form and a 15-minute call sit under every chat. */

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content: "Hi, I can answer questions about Arcaven's services, plans and pricing. What would you like to know?",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [msgs, busy]);

  function close() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    const next = [...msgs, { role: "user" as const, content: text }];
    setMsgs(next);
    setDraft("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const data = (await res.json()) as { reply?: string };
      setMsgs((m) => [...m, { role: "assistant", content: data.reply || "Sorry, something went wrong. The team can help below." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "I couldn't reach the server. The team can help below." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat-widget" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <section className="chatbox" role="dialog" aria-label="Ask Arcaven" data-lenis-prevent>
          <header className="chatbox__head">
            <p className="chatbox__title">Ask Arcaven</p>
            <button type="button" className="chatbox__close" onClick={close}>
              Close
            </button>
          </header>

          <ol className="chatbox__log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => (
              <li key={i} data-role={m.role}>
                <span className="sr-only">{m.role === "user" ? "You:" : "Arcaven:"}</span>
                {m.content}
              </li>
            ))}
            {busy && (
              <li data-role="assistant" className="chatbox__typing">
                Typing…
              </li>
            )}
          </ol>

          <form className="chatbox__form" onSubmit={send}>
            <label className="sr-only" htmlFor="chat-input">
              Your question
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              rows={1}
              maxLength={600}
              placeholder="Ask about services, plans or pricing"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button type="submit" className="chatbox__send" disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>

          <p className="chatbox__human">
            Rather talk to a person?{" "}
            <a href="#contact" onClick={close}>
              Start the free trial
            </a>{" "}
            or <a href={BOOK_CALL_HREF}>book a 15-min call</a>.
          </p>
          <p className="chatbox__note">AI answers can be wrong. Prices are examples until your call.</p>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? "Close chat" : "Ask a question"}
      </button>
    </div>
  );
}
