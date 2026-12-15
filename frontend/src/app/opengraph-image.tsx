import { ImageResponse } from "next/og";

export const alt = "e-Idea — Agentic Marketing Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg,#0f0a1f 0%,#2a0c60 55%,#45139a 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#45139a", border: "2px solid #9468da" }} />
          e-Idea · Agentic
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Your marketing team, powered by intelligent agents.</div>
          <div style={{ fontSize: 30, color: "#d0bcf0" }}>Human-led · Claude-powered · Agent-driven</div>
        </div>
      </div>
    ),
    size,
  );
}
