import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { sharedIdentity as identity } from "@/lib/content";
import { toInlineScriptJson } from "@/lib/json";
import { SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme-mode";
import "./globals.css";

/**
 * Self-hosted fonts. Bundling them (rather than linking Google Fonts at
 * runtime) removes a third-party dependency from the critical path — better
 * availability and no layout shift.
 *
 * - IBM Plex Sans: all UI and body copy.
 * - IBM Plex Mono: endpoints, code panels and small metadata.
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

const TITLE = "Jaeah Lee — Full-Stack Developer";
const DESCRIPTION =
  "Jaeah Lee — full-stack developer building web products end to end: Next.js and React interfaces, Node.js and Spring backends, Solidity smart contracts and cloud infrastructure. Computer Science and Engineering at Inha University.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Jaeah Lee",
  },
  description: DESCRIPTION,
  applicationName: "Jaeah Lee",
  authors: [{ name: "Jaeah Lee", url: SITE_URL }],
  creator: "Jaeah Lee",
  publisher: "Jaeah Lee",
  category: "technology",
  keywords: [
    "Jaeah Lee",
    "Ruthgyeul",
    "full-stack developer",
    "frontend",
    "backend",
    "Web3",
    "blockchain",
    "smart contract",
    "Solidity",
    "dApp",
    "cloud",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
    "Inha University",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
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
    title: "Jaeah Lee",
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
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Jaeah Lee",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/**
 * Schema.org Person markup so search engines and social/AI crawlers can render
 * a rich knowledge panel for the site owner. Kept in sync with content.ts.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jaeah Lee",
  url: SITE_URL,
  image: `${SITE_URL}${identity.avatar}`,
  jobTitle: "Full-Stack Developer",
  description: DESCRIPTION,
  knowsAbout: [
    "Web3",
    "Blockchain",
    "Smart Contracts",
    "Solidity",
    "Cloud Computing",
    "Full-Stack Development",
    "Frontend Development",
    "Backend Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Inha University",
    sameAs: "https://www.inha.ac.kr",
  },
  sameAs: [
    "https://github.com/Ruthgyeul",
    "https://www.linkedin.com/in/leejaeah",
    "https://www.instagram.com/jae.__.ah/",
  ],
};

export const viewport: Viewport = {
  // Mirrors --bg for each theme in globals.css.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1114" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the pre-paint script sets data-theme on <html>
    // before React hydrates, which is expected to differ from the server HTML.
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toInlineScriptJson(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
