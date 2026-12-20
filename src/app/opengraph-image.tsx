import { ImageResponse } from "next/og";

export const alt = "Kh Faiaz Hasan, Flutter Developer";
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
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(120% 90% at 80% 0%, #eee8dc 0%, #faf6ec 60%)",
          color: "#202b24",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: "#15533d", letterSpacing: 4 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#1d7a54" }} /> AVAILABLE FOR REMOTE WORK
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 28, lineHeight: 1.05 }}>Kh Faiaz Hasan</div>
        <div style={{ fontSize: 40, marginTop: 18, color: "#15533d" }}>Flutter Developer for Android, iOS and AI apps</div>
        <div style={{ fontSize: 26, marginTop: 36, color: "#5c5448" }}>Co-founder at SetuOps · Dhaka, Bangladesh</div>
      </div>
    ),
    size,
  );
}
