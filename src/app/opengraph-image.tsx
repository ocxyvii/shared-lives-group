import { ImageResponse } from "next/og";
import { site, heroEyebrow } from "@/data/site";

export const alt = `${site.name} — ${site.descriptor}`;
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
          background: "#faf9f6",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              background: "#171717",
              color: "#faf9f6",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            SL
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#6d6c66", letterSpacing: 5 }}>
            {heroEyebrow.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 600,
              color: "#171717",
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#34342f", lineHeight: 1.4, maxWidth: 920 }}>
            A youth-led community-based organisation in rural Kenya working with
            intersex, transgender and gender non-conforming communities and key
            populations.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#0a6e9b" }}>
          <div style={{ display: "flex", width: 12, height: 12, borderRadius: 999, background: "#55cdfc" }} />
          <div style={{ display: "flex" }}>Health access · Economic empowerment · Rights</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
