import { toLocale } from "@/lib/i18n/config";
import { localeFromParams, type LocaleRouteProps } from "@/lib/i18n/server";
import { OgImage, ogImageMetadata } from "@/lib/og";

/**
 * Next also calls this while collecting static params, without the `[lang]`
 * param; the image id is the same in every locale, so fall back to the default.
 */
export async function generateImageMetadata({ params }: LocaleRouteProps) {
  const { lang } = await params;
  return ogImageMetadata(toLocale(lang));
}

export default async function Image({ params }: LocaleRouteProps) {
  return OgImage(await localeFromParams(params));
}
