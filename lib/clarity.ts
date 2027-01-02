/* Microsoft Clarity: recordings and heatmaps of visits. Nothing loads from
   Microsoft until the visitor accepts cookies. */

const PROJECT = "102ubbn94n8";
const COOKIES = ["_clck", "_clsk"];

type Clarity = { (...args: unknown[]): void; q?: unknown[][] };

declare global {
  interface Window {
    clarity?: Clarity;
  }
}

export function startClarity() {
  if (window.clarity) return;
  const queue: Clarity = (...args) => {
    (queue.q = queue.q || []).push(args);
  };
  window.clarity = queue;
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${PROJECT}`;
  document.head.appendChild(s);
}

/* A changed mind: tell Clarity, clear its cookies here, and reload so its
   script is gone from the page. */
export function stopClarity() {
  if (!window.clarity) return;
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  const host = window.location.hostname.replace(/^www\./, "");
  for (const name of COOKIES) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
  }
  window.location.reload();
}
