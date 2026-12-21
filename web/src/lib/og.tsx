import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { langQuery } from "./api/locale";
import { API_BASE } from "./api/resources";
import { getContent, sharedIdentity } from "./content";
import { localeMeta, type Locale, type LocaleMeta } from "./i18n/config";
import { SITE_HOST } from "./site";

/**
 * Shared Open Graph / Twitter card image generator.
 *
 * Rendered by Next.js for the `opengraph-image` and `twitter-image` file
 * conventions, so the site ships a 1200×630 social preview without committing a
 * binary asset. Colors mirror the light theme and code tokens in
 * src/app/globals.css (inline values are required here: ImageResponse cannot
 * read CSS variables). One card is rendered per locale.
 */

const size = { width: 1200, height: 630 };
const contentType = "image/png";

/** Image metadata for `generateImageMetadata`: one card with a localized alt text. */
export function ogImageMetadata(locale: Locale) {
  const { identity, profile } = getContent(locale);
  return [{ id: "card", alt: `${identity.name} — ${profile.headline}`, size, contentType }];
}

const OG_COLORS = {
  bg: "#ffffff",
  line: "#e6e8ec",
  fg: "#1a1c21",
  muted: "#5a5f6b",
  codeBg: "#15171b",
  codeFg: "#e8e9ec",
  codeDim: "#8a909b",
  codeKey: "#9cc4e8",
  codeString: "#c9d69a",
  success: "#6fcf97",
} as const;

/** The profile picture as a data URL (ImageResponse cannot fetch relative paths). */
function avatarDataUrl(): string {
  const bytes = readFileSync(join(process.cwd(), "public", sharedIdentity.avatar));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

/**
 * ImageResponse's built-in font has no Hangul, and passing `fonts` replaces
 * it, so Pretendard (OTF: the renderer cannot read WOFF2) is loaded only for
 * cards whose text contains Hangul; other cards keep the default font.
 */
const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;

const PRETENDARD_WEIGHTS = { Regular: 400, SemiBold: 600, Bold: 700 } as const;

function fontsFor(texts: readonly string[]) {
  if (!texts.some((text) => HANGUL.test(text))) return undefined;
  const dir = join(process.cwd(), "node_modules", "pretendard", "dist", "public", "static");
  return Object.entries(PRETENDARD_WEIGHTS).map(([style, weight]) => ({
    name: "Pretendard",
    data: readFileSync(join(dir, `Pretendard-${style}.otf`)),
    weight,
    style: "normal" as const,
  }));
}

type LineBreak = LocaleMeta["lineBreak"];

const HEADLINE_FONT_SIZE = 58;

/** Gap between words when they are laid out as separate items: about one space. */
const WORD_GAP = Math.round(HEADLINE_FONT_SIZE * 0.25);

/**
 * The headline, wrapped the way the locale wraps lines. The renderer breaks
 * Korean between any two syllables, and its own keep-all mode can strand
 * trailing punctuation on a line of its own, so keep-all locales render each
 * space-separated word as an unbreakable item of a wrapping row.
 */
function Headline({ text, lineBreak }: { text: string; lineBreak: LineBreak }) {
  const style = {
    display: "flex",
    fontSize: HEADLINE_FONT_SIZE,
    fontWeight: 700,
    letterSpacing: -1.5,
    lineHeight: 1.12,
  } as const;
  if (lineBreak === "normal") return <div style={style}>{text}</div>;
  return (
    <div style={{ ...style, flexWrap: "wrap", columnGap: WORD_GAP }}>
      {text.split(" ").map((word, index) => (
        <span key={index} style={{ whiteSpace: "nowrap" }}>
          {word}
        </span>
      ))}
    </div>
  );
}

/** One `"key": "value"` line of the JSON preview. */
function JsonLine({ name, value }: { name: string; value: string }) {
  return (
    <div style={{ display: "flex", paddingLeft: 28 }}>
      <span style={{ color: OG_COLORS.codeKey }}>{`"${name}"`}</span>
      <span style={{ color: OG_COLORS.codeFg }}>:&nbsp;</span>
      <span style={{ color: OG_COLORS.codeString }}>{`"${value}"`}</span>
    </div>
  );
}

export function OgImage(locale: Locale) {
  const { identity, landing, profile } = getContent(locale);
  const fonts = fontsFor([identity.name, profile.headline, landing.headline, profile.focus]);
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
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
          <img src={avatarDataUrl()} alt="" width={60} height={60} style={{ borderRadius: 30 }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>{identity.name}</div>
          <div style={{ display: "flex", fontSize: 30, color: OG_COLORS.muted }}>{`· ${profile.headline}`}</div>
        </div>

        <Headline text={landing.headline} lineBreak={localeMeta[locale].lineBreak} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            background: OG_COLORS.codeBg,
            borderRadius: 14,
            padding: "22px 28px",
            fontSize: 24,
            fontFamily: "monospace",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", color: OG_COLORS.codeDim }}>
            <span style={{ display: "flex" }}>{`GET ${SITE_HOST}${API_BASE}/profile${langQuery(locale)}`}</span>
            <span style={{ display: "flex", color: OG_COLORS.success }}>200 OK</span>
          </div>
          <div style={{ display: "flex", color: OG_COLORS.codeFg }}>{"{"}</div>
          <JsonLine name="name" value={identity.name} />
          <JsonLine name="focus" value={profile.focus} />
          <div style={{ display: "flex", color: OG_COLORS.codeFg }}>{"}"}</div>
        </div>
      </div>
    ),
    { ...size, ...(fonts ? { fonts } : {}) },
  );
}
