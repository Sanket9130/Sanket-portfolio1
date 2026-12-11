import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          color: "#EFEDDF",
          padding: "64px 72px",
          borderLeft: "10px solid #E5251A",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.18em",
            color: "#9A948A",
            textTransform: "uppercase",
          }}
        >
          <span>PORTFOLIO // 2026</span>
          <span style={{ color: "#FF4D3D" }}>PUNE, MAHARASHTRA, INDIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              fontSize: 128,
              fontWeight: 900,
              lineHeight: 0.85,
              letterSpacing: "-0.02em",
              color: "#EFEDDF",
              textTransform: "uppercase",
            }}
          >
            SANKET
          </div>
          <div
            style={{
              fontSize: 128,
              fontWeight: 900,
              lineHeight: 0.85,
              letterSpacing: "-0.02em",
              color: "#E5251A",
              textTransform: "uppercase",
            }}
          >
            SHELKE.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#9A948A",
            borderTop: "1px solid #2B2B2B",
            paddingTop: 24,
          }}
        >
          <span>Full Stack · Android · Web · Creative Technologist</span>
          <span style={{ color: "#EFEDDF" }}>github.com/Sanket9130</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
