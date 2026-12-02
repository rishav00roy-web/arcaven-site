/* Line icons from Kubai Icons (MIT, github.com/kubai087/kubai-icons),
   24 grid, 1.5 stroke. Generated from icons-line/*.json; "solid" parts
   are filled, the rest are stroked. Each part keeps its layer key so the
   hover motion in globals.css can move it. */

export type IconPart = { d: string; key: string; solid?: true };

export type IconName = "menu" | "x" | "arrow-left" | "arrow-right" | "bot-message-square";

export const ICONS: Record<IconName, readonly IconPart[]> = {
  "menu": [
    { d: "M3.75 5L20.25 5", key: "l0" },
    { d: "M3.75 12L20.25 12", key: "l1" },
    { d: "M3.75 19L20.25 19", key: "l2" },
  ],
  "x": [
    { d: "M5.75 5.75L18.25 18.25M18.25 5.75L5.75 18.25", key: "x" },
  ],
  "arrow-left": [
    { d: "M20.95 12L4.45 12M9.45 17L4.45 12L9.45 7", key: "arrow" },
  ],
  "arrow-right": [
    { d: "M3.05 12L19.55 12M14.55 7L19.55 12L14.55 17", key: "arrow" },
  ],
  "bot-message-square": [
    { d: "M12 3.5L12 6", key: "antenna" },
    { d: "M10.5 2.5A1.5 1.5 0 1 1 13.5 2.5A1.5 1.5 0 1 1 10.5 2.5Z", key: "tip", solid: true },
    { d: "M2.75 13.5C2.75 10.714 2.75 8.947 3.848 7.848C4.947 6.75 6.714 6.75 9.5 6.75L14.5 6.75C17.286 6.75 19.053 6.75 20.152 7.848C21.25 8.947 21.25 10.714 21.25 13.5L21.25 13.5C21.25 16.286 21.25 18.053 20.152 19.152C19.053 20.25 17.286 20.25 14.5 20.25L3.2 20.25C3.014 20.25 2.896 20.25 2.823 20.177C2.75 20.104 2.75 19.986 2.75 19.8Z", key: "bubble" },
    { d: "M9 12L9 15M15 12L15 15", key: "eyes" },
  ],
};
