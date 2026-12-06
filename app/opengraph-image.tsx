import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name}, full-stack engineer`;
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
          padding: 80,
          background: "#0c0c0b",
          color: "#f3efe7",
        }}
      >
        <div style={{ fontSize: 28, color: "#c5b79e", letterSpacing: 4 }}>FULL-STACK ENGINEER</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: "#aaa398", marginTop: 24, maxWidth: 900 }}>
          Products end to end, from Postgres schema to production.
        </div>
      </div>
    ),
    size,
  );
}
