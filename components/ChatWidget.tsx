"use client";

import { useEffect, useRef, useState } from "react";
import { ChatTime, askChat } from "@/components/ChatTime";
import { CONTACT_HREF } from "@/lib/site";

/* The site's AI chat: a glass button in the corner that opens a small panel.
   Answers come from /api/chat (Groq, server-side). A person is always one
   tap away: the contact form sits under every chat. Once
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

/* The koi in a speech bubble: navy line work with one accent stroke, drawn
   in code (no image file) so it stays crisp from 20px up. */
function AiIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      className="ai-icon"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M15.6 19.5A9 9 0 1 1 18.2 17.6L20.4 21.2Z" />
      <path d="M15.3 3.3C13.1 4.9 12.8 8.7 14.7 10.9C16.9 10.4 18.8 9.2 19.8 7.4" />
      <circle cx="16.7" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
      <path d="M13.4 10.7C10.4 12.1 9.6 15.5 11.4 17.3C12.4 18.3 13.9 18.1 14.5 17.1C14.6 15.4 15.6 14.2 17.4 13.6" />
      <path className="ai-icon__accent" d="M8.8 6.4C6.6 8.2 5.9 12.2 7.7 15.6" />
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
    /* The note sits bottom-right, where these sections keep their buttons. */
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setTip(false), {
      rootMargin: "0px 0px -30% 0px",
    });
    for (const id of ["plans", "pricing", "contact"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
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
            <p className="chatbox__title">
              <AiIcon size={26} />
              Ask Arcaven Solutions
            </p>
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
            <a href={CONTACT_HREF} onClick={close}>
              Send us a message
            </a>
            .
          </p>
          <p className="chatbox__note">AI answers can be wrong. Prices are examples until we hear about your store.</p>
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
