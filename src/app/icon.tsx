import { ImageResponse } from "next/og";
import { profile, theme } from "@/config/portfolio";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64,
      background: theme.dark.bg, color: theme.dark.ink, borderRadius: 14, letterSpacing: -2,
      fontWeight: 700, fontSize: 82 / (profile.initials.length + 0.5),
    }}>
      {profile.initials}<span style={{ color: theme.dark.accent }}>.</span>
    </div>,
    size,
  );
}
