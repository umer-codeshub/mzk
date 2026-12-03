import { ImageResponse } from "next/og";

export const alt = "MZK, Muhammad Zia Khalil: AI student and aspiring AI Engineer";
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
          background: "#101113",
          color: "#ece9e2",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
          <div style={{ width: 16, height: 16, background: "#e8b33d" }} />
          Muhammad Zia Khalil
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, fontWeight: 700 }}>
          Building Intelligent Solutions Through Code.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#8e8c86" }}>
          <span>BS Artificial Intelligence, UCP Lahore</span>
          <span style={{ color: "#ece9e2", fontWeight: 800, fontSize: 44 }}>MZK</span>
        </div>
      </div>
    ),
    size,
  );
}
