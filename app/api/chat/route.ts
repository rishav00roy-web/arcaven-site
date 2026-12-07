import { DEMO_MODES, SYSTEM_PROMPT, demoPrompt, type DemoMode } from "@/lib/assistant";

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

const MAX_TURNS = 24;
const MAX_CHARS = 600;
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

/* Only plain user and assistant turns are accepted from the browser. Any
   "system" or other role is dropped, so only this server sets the bot's
   instructions. */
function clean(body: unknown): Msg[] | "long" | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0) return null;
  const msgs = list
    .filter((m): m is Msg => (m as Msg)?.role === "user" || (m as Msg)?.role === "assistant")
    .map((m) => ({ role: m.role, content: String(m.content ?? "").slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content);
  if (msgs.length > MAX_TURNS) return "long";
  if (msgs.at(-1)?.role !== "user") return null;
  return msgs;
}

const say = (reply: string, status = 200, handoff = false, team?: string) => Response.json({ reply, handoff, team }, { status });

/* The plans demo sends which plan it is showing; anything else is the site chat. */
function modeOf(body: unknown): DemoMode | null {
  const m = (body as { mode?: unknown })?.mode;
  return DEMO_MODES.includes(m as DemoMode) ? (m as DemoMode) : null;
}

export async function POST(request: Request) {
  /* Vercel overwrites x-real-ip with the caller's real address; x-forwarded-for's
     first entry can be typed by the caller, so it is never trusted on its own. */
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (limited(ip)) {
    return say("You've sent a lot of messages in a short time. Please try again in a minute, or reach the team with the buttons below.", 429, true);
  }

  let msgs: ReturnType<typeof clean> = null;
  let mode: DemoMode | null = null;
  try {
    const body = await request.json();
    msgs = clean(body);
    mode = modeOf(body);
  } catch {}
  if (msgs === "long") {
    return say("We've covered a lot here. For anything more, the team can pick it up: send a message with the form on this page.", 200, true);
  }
  if (!msgs) return say("Sorry, I didn't catch that. Could you type your question again?", 400);

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return say("The chat isn't switched on yet. The team can answer you directly: send a message with the form on this page.", 503, true);
  }

  for (const model of MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          /* Room for reasoning models' hidden thinking; the prompt keeps replies short. */
          max_tokens: 700,
          ...(model.startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {}),
          messages: [{ role: "system", content: mode ? demoPrompt(mode) : SYSTEM_PROMPT }, ...msgs],
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.status === 404 || res.status === 400) {
        const err = (await res.json().catch(() => null)) as { error?: { code?: string; message?: string } } | null;
        if (/model/i.test(`${err?.error?.code} ${err?.error?.message}`)) continue;
      }
      if (!res.ok) break;
      const data = (await res.json()) as { choices?: { message?: { content?: string }; finish_reason?: string }[] };
      const choice = data.choices?.[0];
      let reply = choice?.message?.content?.trim();
      /* If the model ran out of room, end on the last full sentence. */
      if (reply && choice?.finish_reason === "length") reply = reply.replace(/[^.!?]*$/, "").trim() || reply;
      if (reply && mode === "hybrid") {
        /* The agent hands over with a "TEAM:" line; split it into its own bubble. */
        const [agent, team] = reply.split(/\n?\s*TEAM:\s*/);
        if (team?.trim()) return say(agent.trim() || "Passing you to a teammate now.", 200, false, team.trim());
      }
      if (reply) return say(reply.replace(/^\s*TEAM:\s*/, ""));
      break;
    } catch {
      break;
    }
  }
  return say("I couldn't answer just now. The team can help directly: send a message with the form on this page.", 502, true);
}

/* Health check: says whether the key is set, never the key itself. */
export async function GET() {
  return Response.json({ configured: Boolean(process.env.GROQ_API_KEY) });
}
