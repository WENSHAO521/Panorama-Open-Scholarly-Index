'use client'

import { PageHeader } from './db'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import { DEFAULT_LOCALE, HTML_LANG, localeOfPath, type Locale } from '@/i18n/config'

type Text = { title: string; body: string; searchPublications: string; browseSources: string; documentation: string }

/**
 * The 404 page's text. The host serves one 404.html for every unknown address, so the page is built in English and
 * shows the text of another language in the browser when the address is under that language's prefix.
 */
export function NotFoundBody({ text }: { text: Record<Locale, Text> }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is known only in the browser
    setLocale(localeOfPath(window.location.pathname))
  }, [])
  const t = text[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div className="wrap not-found" lang={locale === DEFAULT_LOCALE ? undefined : HTML_LANG[locale]}>
      <PageHeader tone="sand" art="gap" title={t.title} actions={<>
        <Link href={href('/publications/')} className="btn btn-primary">{t.searchPublications}</Link>
        <Link href={href('/journals/')} className="btn">{t.browseSources}</Link>
        <Link href={href('/docs/')} className="btn">{t.documentation}</Link>
      </>}>
        <p>{t.body}</p>
      </PageHeader>
    </div>
  )
}
