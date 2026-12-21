import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getClientContent, getContent } from "@/lib/content";
import { localeMeta, localizedPath, type Locale } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { alternateOgLocales, pageAlternates } from "@/lib/i18n/metadata";
import { localeFromParams, localeStaticParams, type LocaleRouteProps } from "@/lib/i18n/server";
import { toInlineScriptJson } from "@/lib/json";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme-mode";
import { fontVariables } from "../fonts";
import "../globals.css";

/** Every locale is prerendered; any other first segment is a 404. */
export const dynamicParams = false;
export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleRouteProps): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const { identity, profile, meta } = getContent(locale);
  const title = `${identity.name} — ${profile.headline}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${identity.name}`,
    },
    description: meta.description,
    applicationName: identity.name,
    authors: [{ name: identity.name, url: SITE_URL }],
    creator: identity.name,
    publisher: identity.name,
    category: "technology",
    keywords: [...meta.keywords],
    alternates: pageAlternates(locale, "/"),
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/icons/64x64.png", sizes: "64x64", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      shortcut: ["/favicon.ico"],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    appleWebApp: {
      capable: true,
      title: identity.name,
      statusBarStyle: "black-translucent",
    },
    formatDetection: { email: false, telephone: false, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description: meta.description,
      type: "website",
      url: absoluteUrl(localizedPath(locale, "/")),
      siteName: identity.name,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: alternateOgLocales(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.description,
    },
  };
}

export const viewport: Viewport = {
  // Mirrors --bg for each theme in globals.css.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1114" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Schema.org Person markup so search engines and social/AI crawlers can render
 * a rich knowledge panel for the site owner. Built from the same content as
 * the page.
 */
function personJsonLd(locale: Locale) {
  const { identity, profile, meta, educationEntries } = getContent(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.name,
    url: SITE_URL,
    image: `${SITE_URL}${identity.avatar}`,
    jobTitle: profile.headline,
    description: meta.description,
    knowsAbout: [...meta.knowsAbout],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: educationEntries[0]?.org,
      sameAs: "https://www.inha.ac.kr",
    },
    sameAs: [
      "https://github.com/Ruthgyeul",
      "https://www.linkedin.com/in/leejaeah",
      "https://www.instagram.com/jae.__.ah/",
    ],
  };
}

export default async function RootLayout({ children, params }: LocaleRouteProps & { children: ReactNode }) {
  const locale = await localeFromParams(params);

  return (
    // suppressHydrationWarning: the pre-paint script sets data-theme on <html>
    // before React hydrates, which is expected to differ from the server HTML.
    <html
      lang={localeMeta[locale].htmlLang}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toInlineScriptJson(personJsonLd(locale)) }}
        />
        <I18nProvider value={getClientContent(locale)}>{children}</I18nProvider>
      </body>
    </html>
  );
}
