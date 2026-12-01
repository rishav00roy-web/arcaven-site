import { SYSTEM_PROMPT } from "@/lib/assistant";

/* The site chat's server side. The Groq key lives only in the GROQ_API_KEY
   environment variable on Vercel and never reaches the browser. Each visitor
   gets a small budget of messages (per server instance, which is enough to
   stop casual abuse on a marketing site). */

type Msg = { role: "user" | "assistant"; content: string };

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
/* GROQ_MODEL overrides; otherwise the first of these Groq still serves. */
const MODELS = [process.env.GROQ_MODEL, "llama-3.3-70b-versatile", "openai/gpt-oss-120b", "llama-3.1-8b-instant"].filter(
  (m): m is string => Boolean(m),
);

const MAX_TURNS = 12;
const MAX_CHARS = 800;
const LIMITS = [
  { windowMs: 60_000, max: 8 },
  { windowMs: 24 * 60 * 60_000, max: 60 },
];
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const longest = Math.max(...LIMITS.map((l) => l.windowMs));
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < longest);
  const over = LIMITS.some((l) => recent.filter((t) => now - t < l.windowMs).length >= l.max);
  if (!over) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.delete(hits.keys().next().value!);
  return over;
}

function clean(body: unknown): Msg[] | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0) return null;
  const msgs = list.slice(-MAX_TURNS).map((m) => ({
    role: (m as Msg)?.role === "assistant" ? "assistant" : "user",
    content: String((m as Msg)?.content ?? "").slice(0, MAX_CHARS).trim(),
  })) as Msg[];
  if (msgs.at(-1)?.role !== "user" || !msgs.at(-1)?.content) return null;
  return msgs.filter((m) => m.content);
}

const say = (reply: string, status = 200, handoff = false) => Response.json({ reply, handoff }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return say("You've sent a lot of messages in a short time. Please try again in a minute, or reach the team with the buttons below.", 429, true);
  }

  let msgs: Msg[] | null = null;
  try {
    msgs = clean(await request.json());
  } catch {}
  if (!msgs) return say("Sorry, I didn't catch that. Could you type your question again?", 400);

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return say("The chat isn't switched on yet. The team can answer you directly: start the free 3-day trial or book a 15-minute call below.", 503, true);
  }

  for (const model of MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens: 320,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...msgs],
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.status === 404 || res.status === 400) {
        const err = (await res.json().catch(() => null)) as { error?: { code?: string; message?: string } } | null;
        if (/model/i.test(`${err?.error?.code} ${err?.error?.message}`)) continue;
      }
      if (!res.ok) break;
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const reply = data.choices?.[0]?.message?.content?.trim();
      if (reply) return say(reply);
      break;
    } catch {
      break;
    }
  }
  return say("I couldn't answer just now. The team can help directly: start the free 3-day trial or book a 15-minute call below.", 502, true);
}
