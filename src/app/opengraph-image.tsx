import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Sai Deepak · Full-stack engineer in Hyderabad, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", background: "#0b0b0e", color: "#f5f5f7", width: "100%", height: "100%", paddingLeft: 76 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 550 }}>
        <div style={{ fontSize: 24, letterSpacing: 4, color: "#b19aff" }}>FULL-STACK ENGINEER</div>
        <div style={{ display: "flex", fontSize: 102, fontWeight: 700, letterSpacing: -6, margin: "14px 0 22px" }}>
          Sai Deepak<span style={{ color: "#b19aff" }}>.</span>
        </div>
        <div style={{ fontSize: 30, color: "#aaaab6" }}>Hyderabad, India</div>
      </div>
      <svg width="540" height="480" viewBox="-270 -240 540 480">
        <defs>
          <linearGradient id="ink" x1="-200" y1="120" x2="200" y2="-120" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#419bff"/>
            <stop offset="0.55" stopColor="#9877ff"/>
            <stop offset="1" stopColor="#ff9cbc"/>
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
