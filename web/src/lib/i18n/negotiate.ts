/**
 * Accept-Language negotiation (RFC 9110 §12.5.4), reduced to what the site
 * needs: pick the supported locale the browser ranks highest.
 *
 * Language ranges match on their primary subtag ("ko-KR" → "ko"). Ranges with
 * q=0 are refused, "*" never selects a locale on its own, and ties keep the
 * order the browser sent them in.
 */

interface LanguageRange {
  primary: string;
  quality: number;
}

/** A header can list many ranges; ignore anything past a sane amount. */
const MAX_RANGES = 32;

function parseQuality(params: readonly string[]): number {
  for (const param of params) {
    const [key, value] = param.split("=").map((part) => part.trim());
    if (key?.toLowerCase() !== "q" || value === undefined) continue;
    const quality = Number(value);
    return Number.isFinite(quality) && quality >= 0 && quality <= 1 ? quality : 0;
  }
  return 1;
}

function parseAcceptLanguage(header: string): LanguageRange[] {
  return header
    .split(",")
    .slice(0, MAX_RANGES)
    .map((entry) => {
      const [tag = "", ...params] = entry.split(";").map((part) => part.trim());
      return { primary: tag.split("-")[0]?.toLowerCase() ?? "", quality: parseQuality(params) };
    })
    .filter((range) => range.primary !== "" && range.primary !== "*" && range.quality > 0);
}

/**
 * The supported locale the `Accept-Language` header prefers most, or null when
 * the header is missing or names none of them.
 */
export function pickLocale<T extends string>(acceptLanguage: string | null | undefined, supported: readonly T[]): T | null {
  if (!acceptLanguage) return null;
  const ranked = parseAcceptLanguage(acceptLanguage)
    .map((range, order) => ({ ...range, order }))
    .sort((a, b) => b.quality - a.quality || a.order - b.order);
  for (const range of ranked) {
    const match = supported.find((locale) => locale === range.primary);
    if (match) return match;
  }
  return null;
}
