import { profile, theme } from "@/config/portfolio";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = [profile.name, profile.role, profile.location].filter(Boolean).join(" · ");
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", background: theme.dark.bg, color: theme.dark.ink, width: "100%", height: "100%", paddingLeft: 76 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 550 }}>
        <div style={{ fontSize: 24, letterSpacing: 4, color: theme.dark.accent }}>{profile.role.toUpperCase()}</div>
        <div style={{ display: "flex", fontSize: Math.min(102, 1050 / profile.name.length), fontWeight: 700, letterSpacing: -6, margin: "14px 0 22px" }}>
          {profile.name}<span style={{ color: theme.dark.accent }}>.</span>
        </div>
        <div style={{ fontSize: 30, color: theme.dark.muted }}>{profile.location}</div>
      </div>
      <svg width="540" height="480" viewBox="-270 -240 540 480">
        <defs>
          <linearGradient id="ink" x1="-200" y1="120" x2="200" y2="-120" gradientUnits="userSpaceOnUse">
            {theme.gradient.map(stop => <stop key={stop.offset} offset={stop.offset} stopColor={stop.color}/>)}
          </linearGradient>
        </defs>
        <g transform="rotate(-28)" fill="none" stroke="url(#ink)" strokeWidth="1.35">
          {Array.from({ length: 144 }, (_, i) => {
            const a = 2 * Math.PI * i / 144;
            const x = (144 + 17 * Math.sin(3 * a)) * Math.cos(a);
            const y = 105 * Math.sin(a) + 22 * Math.cos(2 * a);
            return <ellipse key={i} cx={x} cy={y} rx="91" ry="37" transform={`rotate(${6.25 * i + 34} ${x} ${y})`} />;
          })}
        </g>
      </svg>
    </div>,
    size,
  );
}
