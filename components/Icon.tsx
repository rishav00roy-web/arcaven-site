import { ICONS, type IconName } from "@/lib/icons";

/* One Kubai line icon (MIT, github.com/kubai087/kubai-icons), in the text
   colour. Its parts carry their layer names, so a hover on the button around
   it can play the icon's own small motion (see .icon in globals.css). */
export default function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`icon icon--${name}${className ? ` ${className}` : ""}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name].map((p) =>
        p.solid ? (
          <path key={p.key} className={`icon__${p.key}`} d={p.d} fill="currentColor" />
        ) : (
          <path
            key={p.key}
            className={`icon__${p.key}`}
            d={p.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ),
      )}
    </svg>
  );
}
