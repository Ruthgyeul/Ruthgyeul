import { ImageResponse } from "next/og";
import { identity, profile } from "./content";

/**
 * Shared Open Graph / Twitter card image generator.
 *
 * Rendered by Next.js for the `opengraph-image` and `twitter-image` file
 * conventions, so the site ships a 1200×630 social preview without committing a
 * binary asset. Colors mirror the design tokens in src/app/globals.css (inline
 * values are required here: ImageResponse cannot read CSS variables).
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${identity.name} — ${profile.headline}`;

const OG_COLORS = {
  bg: "#0b0d12",
  surface: "#11141b",
  line: "#232733",
  fg: "#e8eaef",
  muted: "#949cad",
  brand: "#5b8def",
  brandSoft: "#1b2a47",
} as const;

const HIGHLIGHTED_STACK = ["TypeScript", "Next.js", "Solidity", "AWS", "Docker"];

export function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG_COLORS.bg,
          color: OG_COLORS.fg,
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: OG_COLORS.brandSoft,
              color: OG_COLORS.brand,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {identity.initials}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: OG_COLORS.muted }}>ruthgyeul.xyz</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {identity.name}
          </div>
          <div style={{ display: "flex", fontSize: 38, color: OG_COLORS.muted }}>
            {`${profile.headline} — ${profile.focus}`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {HIGHLIGHTED_STACK.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                border: `1px solid ${OG_COLORS.line}`,
                background: OG_COLORS.surface,
                borderRadius: 10,
                padding: "10px 20px",
                fontSize: 24,
                color: OG_COLORS.muted,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
