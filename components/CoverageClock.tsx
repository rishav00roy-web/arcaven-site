"use client";

import { useEffect, useState } from "react";

const CITIES = [
  { city: "Sydney", zone: "Australia/Sydney" },
  { city: "London", zone: "Europe/London" },
  { city: "New York", zone: "America/New_York" },
  { city: "Los Angeles", zone: "America/Los_Angeles" },
] as const;

function local(zone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { time: `${get("hour")}:${get("minute")}`, hour: Number(get("hour")), weekend: ["Sat", "Sun"].includes(get("weekday")) };
}

/* The team works London and New York business hours; the AI agent always
   answers. Four cities show their real local time and who is on right now.
   Renders dashes until the browser knows the time, so markup matches. */
export default function CoverageClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);

  let teamOn = false;
  if (now) {
    const ldn = local("Europe/London", now);
    const nyc = local("America/New_York", now);
    teamOn = (!ldn.weekend && ldn.hour >= 9 && ldn.hour < 18) || (!nyc.weekend && nyc.hour >= 9 && nyc.hour < 18);
  }

  return (
    <div className="clock">
      <p className="clock__status" aria-live="polite">
        {now ? (
          <>
            <span className="clock__dot" aria-hidden="true" />
            {teamOn ? "Right now: the team and your AI agent are answering." : "Right now: your AI agent is answering. The team is back at 9 AM London."}
          </>
        ) : (
          " "
        )}
      </p>
      <dl className="clock__cities" aria-label="Local time where your customers are">
        {CITIES.map((c) => (
          <div key={c.city}>
            <dt>{c.city}</dt>
            <dd>{now ? local(c.zone, now).time : "--:--"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
