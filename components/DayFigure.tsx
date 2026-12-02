"use client";

import { Relay } from "@lucasmarkes/hairline/react";
import { useLite } from "@/components/Quality";

/* Hairline's Relay (MIT, github.com/lucasmarkes/hairline): a hub with
   branches of tiles, the path to one lighting hop by hop. Here it stands
   for a message going from the AI agent to the teammate who takes it.
   Line work drawn in code, no image files; it plays on its own and answers
   the pointer, and holds still with reduced motion or in lite quality. */
export default function DayFigure() {
  const lite = useLite();
  return (
    <Relay
      className="day-figure"
      play={!lite}
      intensity={0.55}
      theme="light"
      aria-label="A message passing from the AI agent, hop by hop, to the teammate who answers it."
    />
  );
}
