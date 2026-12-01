"use client";

import { useEffect, useState } from "react";

const CITIES = [
  { city: "London", zone: "Europe/London", label: "GMT/BST" },
  { city: "New York", zone: "America/New_York", label: "EST" },
] as const;

function read(zone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour"));
  const weekend = ["Sat", "Sun"].includes(get("weekday"));
  return { time: `${get("hour")}:${get("minute")}`, open: !weekend && hour >= 9 && hour < 18 };
}

/* The two desks Arcaven covers, with the real local time in each and whether
   that city is inside business hours right now. Renders dashes until the
   browser knows the time, so server and client markup match. */
export default function CoverageClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);

  return (
    <dl className="clock" aria-label="Local time in the cities we cover">
      {CITIES.map((c) => {
        const r = now ? read(c.zone, now) : null;
        return (
          <div className="clock__city" key={c.city}>
            <dt>
              {c.city} <span>{c.label}</span>
            </dt>
            <dd>
              <span className="clock__time">{r ? r.time : "--:--"}</span>
              <span className="clock__state" data-open={r?.open ?? false}>
                {r ? (r.open ? "Desk open" : "After hours") : " "}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
