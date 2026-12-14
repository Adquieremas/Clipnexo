import type { CSSProperties, ReactNode } from "react";

export type ToolIconName =
  | "user"
  | "lightbulb"
  | "zap"
  | "message"
  | "hashtag"
  | "tag"
  | "heading"
  | "ruler"
  | "align-left"
  | "type"
  | "code"
  | "clock"
  | "bell"
  | "image"
  | "dollar"
  | "bar-chart"
  | "megaphone"
  | "shopping-bag"
  | "file-text"
  | "edit"
  | "calendar"
  | "at-sign"
  | "list"
  | "check-circle"
  | "shrink"
  | "repeat"
  | "quote"
  | "star"
  | "music"
  | "graduation-cap"
  | "smile"
  | "sticker"
  | "gift"
  | "grid"
  | "crop"
  | "palette"
  | "shield";

export type ToolIconColor =
  | "tiktok"
  | "youtube"
  | "instagram"
  | "facebook"
  | "shortVideo"
  | "social"
  | "students"
  | "resources";

const ICON_PATHS: Record<ToolIconName, ReactNode> = {
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  lightbulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.44.9 1.02.9 1.6v.5h5.2v-.5c0-.58.3-1.16.9-1.6A6 6 0 0 0 12 3Z" />
    </>
  ),
  zap: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  message: <path d="M4 5h16v11H8l-4 4V5Z" />,
  hashtag: <path d="M5 9h14M5 15h14M9 4 7 20M17 4l-2 16" />,
  tag: (
    <>
      <path d="M12 3h6a2 2 0 0 1 2 2v6l-9.5 9.5a2 2 0 0 1-2.8 0L3 16.3a2 2 0 0 1 0-2.8L12.5 4a2 2 0 0 1 1.5-1Z" />
      <circle cx="16.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  heading: <path d="M5 4v16M19 4v16M5 12h14" />,
  ruler: (
    <>
      <rect x="3" y="9" width="18" height="6" rx="1" />
      <path d="M7 9v2.5M11 9v3.5M15 9v2.5" />
    </>
  ),
  "align-left": <path d="M4 6h16M4 11h10M4 16h14M4 21h8" />,
  type: <path d="M5 5h14M12 5v14M9 19h6" />,
  code: <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bell: (
    <>
      <path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 14 6 10Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="m5 18 5-5 3 3 4-5 4 5" />
    </>
  ),
  dollar: (
    <>
      <path d="M12 3v18" />
      <path d="M16.5 7.5a3.5 3.5 0 0 0-3.5-2h-1a3 3 0 0 0 0 6h0a3 3 0 0 1 0 6h-1a3.5 3.5 0 0 1-3.5-2" />
    </>
  ),
  "bar-chart": <path d="M5 21V10M12 21V5M19 21v-7M3 21h18" />,
  megaphone: (
    <>
      <path d="M3 10v4h3l9 4V6l-9 4H3Z" />
      <path d="M18.5 9a3.3 3.3 0 0 1 0 6" />
    </>
  ),
  "shopping-bag": (
    <>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  "file-text": (
    <>
      <path d="M7 3h7l4 4v14H7V3Z" />
      <path d="M9 12h6M9 16h6M9 8h2" />
    </>
  ),
  edit: <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  "at-sign": (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5" />
    </>
  ),
  list: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12.5 2.3 2.3 4.7-5.1" />
    </>
  ),
  shrink: <path d="M14 10 21 3M14 10h5M14 10V5M10 14 3 21M10 14H5M10 14v5" />,
  repeat: <path d="M17 2 21 6l-4 4M3 12v-2a4 4 0 0 1 4-4h14M7 22 3 18l4-4M21 12v2a4 4 0 0 1-4 4H3" />,
  quote: (
    <>
      <path d="M7 7a3 3 0 0 0-3 3v3h4v-6Z" />
      <path d="M16 7a3 3 0 0 0-3 3v3h4v-6Z" />
    </>
  ),
  star: <path d="m12 3 2.6 5.8 6.4.6-4.8 4.3 1.4 6.2L12 16.8 6.4 20l1.4-6.2L3 9.5l6.4-.7L12 3Z" />,
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  "graduation-cap": (
    <>
      <path d="m2 9 10-4 10 4-10 4-10-4Z" />
      <path d="M6 11v4c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-4" />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 14c.7 1.2 2 2 3.5 2s2.8-.8 3.5-2" />
      <path d="M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  sticker: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7Z" />
      <path d="M14 3v5a2 2 0 0 0 2 2h5" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="8.5" width="17" height="12" rx="1" />
      <path d="M3.5 13h17M12 8.5v12" />
      <path d="M12 8.5c-1.8 0-4.5-1-4.5-3A2 2 0 0 1 12 5a2 2 0 0 1 4.5.5c0 2-2.7 3-4.5 3Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.5" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="1.5" />
    </>
  ),
  crop: <path d="M7 2v15a2 2 0 0 0 2 2h15M2 7h15a2 2 0 0 1 2 2v15" />,
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.8 1.8-1.8H16a4.5 4.5 0 0 0 4.5-4.5C20.5 6.3 16.7 3 12 3Z" />
      <circle cx="7.5" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="7.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  shield: <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />,
};

const COLOR_HEX: Record<ToolIconColor, string> = {
  tiktok: "#f472b6",
  youtube: "#f87171",
  instagram: "#c084fc",
  facebook: "#60a5fa",
  shortVideo: "#fb923c",
  social: "#2dd4bf",
  students: "#a3e635",
  resources: "#fbbf24",
};

export function toolIconBadgeStyle(color: ToolIconColor): CSSProperties {
  const hex = COLOR_HEX[color];
  return {
    background: `linear-gradient(135deg, ${hex}, ${hex}cc)`,
    color: "#fff",
    boxShadow: `0 6px 16px -6px ${hex}99`,
  };
}

export default function ToolIconBadge({
  icon,
  color,
  size = 40,
}: {
  icon: ToolIconName;
  color: ToolIconColor;
  size?: number;
}) {
  const iconSize = Math.round(size * 0.5);
  return (
    <span
      className="tool-icon-badge"
      style={{ ...toolIconBadgeStyle(color), width: size, height: size, borderRadius: Math.round(size * 0.25) }}
    >
      <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ICON_PATHS[icon]}
      </svg>
    </span>
  );
}
