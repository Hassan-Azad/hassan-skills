import { ImageResponse } from "next/og";

// Default social share image for every page that doesn't set its own.
export const alt = "Hassan Azad: AI agents, voice AI and business automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const steps = [
  { label: "Trigger", color: "#6F7C96" },
  { label: "AI agent", color: "#34D3E8" },
  { label: "Tools", color: "#34D3E8" },
  { label: "Approval", color: "#A08CF7" },
  { label: "Result", color: "#E6EBF5" },
];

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
          background: "#0A1020",
          color: "#E6EBF5",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#A3AEC4" }}>Hassan Azad</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
            AI agents, voice AI and automation built for your business
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {steps.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  border: `2px solid ${s.color}`,
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontSize: 24,
                  color: s.color,
                }}
              >
                {s.label}
              </div>
              {i < steps.length - 1 && <div style={{ width: 28, height: 2, background: "#1E2942" }} />}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
