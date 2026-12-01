"use client";

import { useEffect, useState } from "react";
import CopyEmail from "@/components/CopyEmail";
import { COMPANY, CONTACT } from "@/lib/site";

/* No backend: submitting opens the visitor's email app with the details
   filled into a message to Alim. */
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "opening" | "sent">("idle");

  useEffect(() => {
    if (state !== "opening") return;
    const t = setTimeout(() => setState("sent"), 1200);
    return () => clearTimeout(t);
  }, [state]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `Free 3-Day Trial request: ${get("brand") || get("name")}`;
    const body = [
      `Full Name: ${get("name")}`,
      `Work Email: ${get("email")}`,
      `Brand / Website URL: ${get("brand")}`,
      `Monthly Order Volume: ${get("volume")}`,
      `Looking for: ${get("need")}`,
      "",
      "Message / Biggest Pain Point:",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState("opening");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset className="choice">
        <legend>What do you need?</legend>
        <div>
          {CONTACT.needs.map((n) => (
            <label key={n}>
              <input type="radio" name="need" value={n} defaultChecked={n === "Both"} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form__row">
        <label className="field">
          <span>Full name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>Store URL</span>
          <input name="brand" autoComplete="url" required />
        </label>
        <label className="field">
          <span>Monthly orders</span>
          <select name="volume" required defaultValue="">
            <option value="" disabled>
              Select volume
            </option>
            {CONTACT.volumes.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>
          Biggest support headache <em>(optional)</em>
        </span>
        <textarea name="message" rows={4} />
      </label>
      <button className="button button--light" type="submit" disabled={state === "opening"} aria-busy={state === "opening"}>
        {state === "opening" ? "Opening your email app…" : CONTACT.submit}
      </button>
      <p className="form__note" role="status">
        {state === "sent" ? (
          <>
            Your email is ready with your details filled in. Press send and Alim replies within 2
            business hours. Nothing opened? Write to <CopyEmail />.
          </>
        ) : (
          "Submitting opens your email app with these details ready to send."
        )}
      </p>
    </form>
  );
}
