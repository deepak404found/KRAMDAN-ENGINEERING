import { ImageResponse } from "next/og";
import { BRAND_NAME } from "@/config/site";
import { en } from "@/i18n/dictionaries/en";

// Default OG font has no Devanagari glyphs, so the card stays in English for both locales.
const BRAND_DESCRIPTOR = en.brand.descriptor;
const BRAND_TAGLINE = en.brand.tagline;

export const alt = `${BRAND_NAME} — ${BRAND_DESCRIPTOR}`;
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
          padding: 72,
          background: "linear-gradient(135deg, #101214 0%, #191E21 60%, #2a1a0e 100%)",
          color: "#F1F0EB",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 22, height: 22, background: "#F07824" }} />
          <div style={{ fontSize: 30, letterSpacing: 8, fontWeight: 700 }}>{BRAND_NAME}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Built with Strength.</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#F07824" }}>
            Restored with Skill.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#A0A5A7", letterSpacing: 3 }}>
          <div>{BRAND_DESCRIPTOR.toUpperCase()}</div>
          <div>{BRAND_TAGLINE}</div>
        </div>
      </div>
    ),
    size,
  );
}
