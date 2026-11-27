import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Digital Marketing, Website Development & Graphic Design`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#05070F",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(79,116,255,0.45), transparent 45%), radial-gradient(circle at 90% 90%, rgba(139,92,246,0.4), transparent 45%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg,#9DB6FF,#4F74FF,#8B5CF6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Prestige Carry</div>
            <div style={{ fontSize: 16, letterSpacing: 8, color: "#AEB3C5" }}>LIMITED</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 950 }}>
            Digital work that carries your brand further.
          </div>
          <div style={{ fontSize: 28, color: "#C9D5FF" }}>Digital Marketing · Website Development · Graphic Design</div>
        </div>
      </div>
    ),
    size,
  );
}
