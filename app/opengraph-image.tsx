import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Monogram } from "@/components/monogram";

export const alt = "Ayush Patil — AI Engineer & Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public/ayush.png"), "base64");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "76px 100px",
        background: "#fafaf9",
        color: "#1c1917",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <Monogram width={88} ink="#1c1917" />
        <div style={{ display: "flex", marginTop: 52, fontWeight: 700, fontSize: 100, letterSpacing: "-0.04em" }}>
          Ayush Patil<span style={{ color: "#2667ff" }}>.</span>
        </div>
        <div style={{ fontSize: 34, marginTop: 10 }}>AI Engineer &amp; Full Stack Developer</div>
        <div style={{ fontSize: 26, marginTop: 56, color: "#57534e" }}>ayushpatil.in</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: 14,
          background: "white",
          boxShadow: "0 12px 32px #201d1826",
          borderRadius: 14,
          transform: "rotate(5deg)",
        }}
      >
        {/* ImageResponse renders its own image primitives. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/png;base64,${portrait}`} width={300} height={300} style={{ borderRadius: 6 }} />
        <div style={{ margin: "16px 4px 4px", fontSize: 22, color: "#57534e" }}>Pune, India</div>
      </div>
    </div>,
    size,
  );
}
