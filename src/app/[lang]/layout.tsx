import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import { OG_LOCALE, localePath } from "@/i18n/config";
import { getMessages } from "@/i18n";
import { localeOf, type LangProps } from "@/i18n/routes";
import { siteMetadata, siteViewport } from "../site-metadata";

// The pages of every language except English, under the language's prefix (/zh/). Each page lists the languages it is
// built in (src/i18n/routes.tsx); links to the pages a language does not have go to the English originals.
export async function generateMetadata(props: LangProps): Promise<Metadata> {
  const locale = await localeOf(props);
  const home = getMessages(locale).home;
  return {
    ...siteMetadata,
    title: { default: home.metaTitle, template: "%s · POSI" },
    description: home.metaDescription,
    openGraph: { ...siteMetadata.openGraph, title: home.metaTitle, description: home.metaDescription, locale: OG_LOCALE[locale], url: localePath(locale, "/") },
    twitter: { ...siteMetadata.twitter, title: home.metaTitle, description: home.metaDescription },
  };
}
export const viewport = siteViewport;

export default async function RootLayout(props: LangProps & { children: React.ReactNode }) {
  return <RootShell locale={await localeOf(props)}>{props.children}</RootShell>;
}
