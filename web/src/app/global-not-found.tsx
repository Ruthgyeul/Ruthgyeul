import type { Metadata } from "next";
import { headers } from "next/headers";
import { NotFoundScreen } from "@/components/NotFoundScreen";
import { getClientContent, getContent } from "@/lib/content";
import { localeMeta, toLocale, type Locale } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { LOCALE_HEADER } from "@/lib/i18n/routing";
import { themeInitScript } from "@/lib/theme-mode";
import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * 404 page for every unknown URL. The root layout sits under the dynamic
 * `[lang]` segment, so Next renders this page outside it: it brings its own
 * document, fonts and theme script. The locale comes from the header that
 * src/proxy.ts sets from the requested path.
 */
async function requestLocale(): Promise<Locale> {
  return toLocale((await headers()).get(LOCALE_HEADER));
}

export async function generateMetadata(): Promise<Metadata> {
  const { errorCopy, identity } = getContent(await requestLocale());
  // Next adds `noindex` to 404 responses itself.
  return { title: `${errorCopy.notFound.title} · ${identity.name}` };
}

export default async function GlobalNotFound() {
  const locale = await requestLocale();
  const content = getClientContent(locale);

  return (
    // suppressHydrationWarning: the pre-paint script sets data-theme on <html>.
    <html lang={localeMeta[locale].htmlLang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <I18nProvider value={content}>
          <NotFoundScreen copy={content.errorCopy.notFound} />
        </I18nProvider>
      </body>
    </html>
  );
}
