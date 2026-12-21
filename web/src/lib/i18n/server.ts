import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "./config";

/** Route props of every page and layout under `app/[lang]/`. */
export interface LocaleRouteProps {
  params: Promise<{ lang: string }>;
}

/** Static params for the `[lang]` segment: one entry per locale. */
export const localeStaticParams = (): Array<{ lang: Locale }> => locales.map((lang) => ({ lang }));

/** The locale of a `[lang]` route; unknown values render the 404 page. */
export async function localeFromParams(params: LocaleRouteProps["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
