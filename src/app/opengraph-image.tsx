import { ImageResponse } from "next/og";
import { siteConfig } from "@/shared/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 80% 0%, #312e81 0%, #09090b 55%)",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontFamily: "monospace",
            color: "#a5b4fc",
          }}
        >
          <span>devluna</span>
          <span style={{ color: "#3f3f46" }}>/</span>
          <span style={{ color: "#a1a1aa" }}>portfólio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.03em" }}>
            Eliedson Luna
          </div>
          <div style={{ fontSize: 44, color: "#a1a1aa" }}>
            Desenvolvedor Frontend
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#a1a1aa",
          }}
        >
          <span>React · Next.js · TypeScript</span>
          <span style={{ color: "#818cf8" }}>devluna.com.br</span>
        </div>
      </div>
    ),
    size
  );
}
