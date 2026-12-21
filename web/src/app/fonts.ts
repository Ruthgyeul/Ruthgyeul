import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
// Pretendard for Korean pages, bundled from npm. The dynamic-subset build
// splits the font into unicode-range slices, so a page downloads only the
// slices its text uses; other locales never reference the font.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";

/**
 * Self-hosted fonts, shared by the locale layout and the global 404 page.
 * Bundling them (rather than linking Google Fonts at runtime) removes a
 * third-party dependency from the critical path — better availability and no
 * layout shift.
 *
 * - IBM Plex Sans: all UI and body copy.
 * - IBM Plex Mono: endpoints, code panels and small metadata.
 * - Pretendard Variable: Korean pages (see html:lang(ko) in globals.css).
 */
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

/** Class names that define the font CSS variables; put them on `<html>`. */
export const fontVariables = `${plexSans.variable} ${plexMono.variable}`;
