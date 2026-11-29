import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Default social-share image for every page without its own (course pages use
// their thumbnail). English-only text: the OG renderer has no Bangla font.
export const alt =
  "Moon IT Training Institute, Feni — Computer & Language Training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public/logo/logoWhite.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "70px 80px",
        background: "linear-gradient(135deg, #0b1f4d 0%, #1d4ed8 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse needs <img> */}
      <img src={logoSrc} height={110} alt="" style={{ objectFit: "contain" }} />
      <div style={{ fontSize: 68, fontWeight: 800, marginTop: 40 }}>
        Moon IT Training Institute
      </div>
      <div style={{ fontSize: 38, marginTop: 14, opacity: 0.92 }}>
        Best Computer, Freelancing & Language Training in Feni
      </div>
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 44,
          fontSize: 28,
          opacity: 0.85,
        }}
      >
        <span>BTEB Approved</span>
        <span>•</span>
        <span>Rail Gate, Feni Sadar</span>
        <span>•</span>
        <span>01785-882381</span>
      </div>
    </div>,
    size,
  );
}
