"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK_CALL_HREF } from "@/lib/site";
import { ChatTime, askChat } from "@/components/ChatTime";

/* The site's AI chat: a glass button in the corner that opens a small panel.
   Answers come from /api/chat (Groq, server-side). A person is always one
   tap away: the contact form and a 15-minute call sit under every chat. Once
   per visitor, a small note beside the button invites them to try it. */

type Msg = { role: "user" | "assistant"; content: string; at: number; greeting?: boolean };

const GREETING = "Hi, I can answer questions about Arcaven Solutions' services, plans and pricing. What would you like to know?";
const TIP_KEY = "arcaven:ai-tip";

function tipSeen() {
  try {
    return localStorage.getItem(TIP_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberTip() {
  try {
    localStorage.setItem(TIP_KEY, "1");
  } catch {}
}

/* A speech bubble with a small spark inside: the spark twinkles while idle. */
function AiIcon() {
  return (
    <svg className="ai-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path className="ai-icon__spark" d="M12 5.8l1.05 2.75L15.8 9.6l-2.75 1.05L12 13.4l-1.05-2.75L8.2 9.6l2.75-1.05Z" fill="currentColor" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [tip, setTip] = useState(false);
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

  /* The invitation shows after a few seconds or a good scroll, once ever. */
  useEffect(() => {
    if (tipSeen()) return;
    const show = () => {
      setTip(true);
      cleanup();
    };
    const onScroll = () => window.scrollY > 900 && show();
    const timer = window.setTimeout(show, 7000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, []);

  /* Once shown, the invitation steps aside by itself after a while, or as
     soon as the visitor reaches the form, so it never sits over content. */
  useEffect(() => {
    if (!tip) return;
    const timer = window.setTimeout(() => setTip(false), 12000);
    const form = document.getElementById("contact");
    const io = form
      ? new IntersectionObserver(([e]) => e.isIntersecting && setTip(false), { rootMargin: "0px 0px -30% 0px" })
      : null;
    if (form && io) io.observe(form);
    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [tip]);

  function dismissTip() {
    setTip(false);
    rememberTip();
  }

  function openChat() {
    dismissTip();
    if (!msgs.length) setMsgs([{ role: "assistant", content: GREETING, at: Date.now(), greeting: true }]);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: text, at: Date.now() }];
    setMsgs(next);
    setDraft("");
    setBusy(true);
    const { reply } = await askChat(next.filter((m) => !m.greeting).map(({ role, content }) => ({ role, content })));
    setMsgs((m) => [...m, { role: "assistant", content: reply, at: Date.now() }]);
    setBusy(false);
  }

  return (
    <div className="chat-widget" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <section className="chatbox" role="dialog" aria-label="Ask Arcaven Solutions" data-lenis-prevent>
          <header className="chatbox__head">
            <p className="chatbox__title">Ask Arcaven Solutions</p>
            <button type="button" className="chatbox__close" onClick={close}>
              Close
            </button>
          </header>

          <ol className="chatbox__log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => (
              <li key={i} data-role={m.role}>
                <p className="chatbox__bubble">
                  <span className="sr-only">{m.role === "user" ? "You:" : "Arcaven Solutions:"}</span>
                  {m.content}
                </p>
                <ChatTime at={m.at} />
              </li>
            ))}
            {busy && (
              <li data-role="assistant">
                <p className="chatbox__bubble chatbox__typing">
                  <span className="sr-only">Typing</span>
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </p>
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
              Send us your details
            </a>{" "}
            or <a href={BOOK_CALL_HREF}>book a 15-min call</a>.
          </p>
          <p className="chatbox__note">AI answers can be wrong. Prices are examples until your call.</p>
        </section>
      )}

      {tip && !open && (
        <aside className="ai-tip" aria-label="Try our AI">
          <button type="button" className="ai-tip__open" onClick={openChat}>
            <strong>Got a question?</strong> Ask our AI agent. It answers in seconds.
          </button>
          <button type="button" className="ai-tip__close" aria-label="Dismiss" onClick={dismissTip}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </aside>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-expanded={open}
        onClick={() => (open ? close() : openChat())}
      >
        <AiIcon />
        <span className="chat-launcher__label">{open ? "Close chat" : "Ask our AI"}</span>
      </button>
    </div>
  );
}
