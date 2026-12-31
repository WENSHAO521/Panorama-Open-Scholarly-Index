import localFont from "next/font/local";
import "@/app/globals.css";
import { ScrollbarReveal } from '@/components/ScrollbarReveal'
import { ScrollFocus } from '@/components/ScrollFocus'
import { SiteHeader } from "@/components/SiteHeader";
import { Assistant } from "@/components/Assistant";
import { SiteFooter } from "@/components/SiteFooter";
import { TRANSLATION_GUARD_SCRIPT } from "@/lib/translation-guard";
import { THEME_SCRIPT } from "@/lib/theme";
import { HTML_LANG, type Locale } from "@/i18n/config";
import { clientMessages, getMessages } from "@/i18n";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { jsonLdText, siteJsonLd } from "@/lib/structured-data";

// The site's own faces are declared in src/styles/fonts.css. IBM Plex Sans stays for the certificates and the seal
// only (issued documents keep their look), so it is not preloaded and a page without them never fetches it.
const ibmPlexSans = localFont({
  variable: "--font-ibm",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/ibm-plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans-700.woff2", weight: "700", style: "normal" },
  ],
});

/**
 * The <html> document shared by every root layout (one per language) and by the global 404 page.
 * `locale` is the language of the interface text; it sets the `lang` attribute, the strings and the address prefix of the links.
 */
export function RootShell({ locale, children }: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  const messages = getMessages(locale);
  return (
    <html lang={HTML_LANG[locale]} className={`${ibmPlexSans.variable} h-full`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- the document head of a root layout, as before the move into this component */}
      <head>
        {/* Before React loads: survive browser page translation (see lib/translation-guard). */}
        <script dangerouslySetInnerHTML={{ __html: TRANSLATION_GUARD_SCRIPT }} />
        {/* Applies a pinned Light/Dark choice before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* The site and its publisher for search engines (schema.org). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(siteJsonLd()) }} />
        <link rel="alternate" type="application/rss+xml" title="POSI news" href="/announcements/feed.xml" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <LocaleProvider locale={locale} messages={clientMessages(messages)}>
          <SiteHeader />
          <ScrollbarReveal />
          <ScrollFocus />
          <main id="main-content" className="flex-1">{children}</main>
          <SiteFooter year={new Date().getFullYear()} />
          <Assistant label={messages.header.assistant} />
        </LocaleProvider>
      </body>
    </html>
  );
}
