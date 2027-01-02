/* The visitor's cookie choice and the "don't count me" switch, kept in this
   browser. Read by the cookie banner, the footer link and the analytics. */

export type Choice = "yes" | "no";

const COOKIES_KEY = "arcaven:cookies";
const COUNT_KEY = "arcaven:count";

const listeners = new Set<() => void>();
let reopened = false;

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* "ask" shows the banner. With storage blocked a choice could not be
   remembered, so that counts as no. */
export function cookieState(): Choice | "ask" {
  if (reopened) return "ask";
  try {
    const v = localStorage.getItem(COOKIES_KEY);
    return v === "yes" || v === "no" ? v : "ask";
  } catch {
    return "no";
  }
}

export function choose(choice: Choice) {
  reopened = false;
  try {
    localStorage.setItem(COOKIES_KEY, choice);
  } catch {}
  listeners.forEach((fn) => fn());
}

export function reopenCookies() {
  reopened = true;
  listeners.forEach((fn) => fn());
}

/* Open any page once with ?count=off to leave this browser out of Vercel
   Analytics and Clarity, and with ?count=on to count it again. */
export function notCounted() {
  try {
    const q = new URLSearchParams(window.location.search).get("count");
    if (q === "off") localStorage.setItem(COUNT_KEY, "off");
    if (q === "on") localStorage.removeItem(COUNT_KEY);
    return localStorage.getItem(COUNT_KEY) === "off";
  } catch {
    return false;
  }
}
