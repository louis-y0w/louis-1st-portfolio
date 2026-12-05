import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "VIVANT — Dressed in Colour";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DOTS = ["#FF5A1F", "#FFD65C", "#D6F24B", "#34CBB8", "#2E3FE8", "#EE2A7B"];

export default async function OpengraphImage() {
  const [anton, serif] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/anton-latin-400-normal.woff")),
    readFile(join(process.cwd(), "src/fonts/instrument-serif-latin-400-italic.woff")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F6F1E8", padding: 64 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {DOTS.map((c) => (
            <div key={c} style={{ width: 54, height: 54, borderRadius: 999, background: c }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Anton", fontSize: 230, lineHeight: 0.9, color: "#16121B", letterSpacing: -2 }}>VIVANT</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 18 }}>
            <div style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 64, color: "#FF5A1F" }}>Dressed in colour</div>
            <div style={{ fontSize: 26, color: "#16121B", opacity: 0.6, letterSpacing: 4 }}>THE COLOUR ISSUE · SS26</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
