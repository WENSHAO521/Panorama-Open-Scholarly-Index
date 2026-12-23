'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { PageHeader } from '@/components/db'
import { useLocale } from '@/i18n/LocaleProvider'
import { localePath, type Locale } from '@/i18n/config'
import { text as en } from '@/i18n/pages/en/PageError'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PageError'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PageError'
import { text as ko } from '@/i18n/pages/ko/PageError'
import { text as fr } from '@/i18n/pages/fr/PageError'
import { text as es } from '@/i18n/pages/es/PageError'
import { text as ja } from '@/i18n/pages/ja/PageError'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

// Shown in place of a page that failed in the browser, inside the site's header and footer, instead of the
// framework's bare error screen. The error.tsx of every root layout renders it.
export function PageError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const locale = useLocale()
  const w = WORDS[locale]
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="wrap">
      <PageHeader tone="red" art="gap" title={w.title} actions={<>
        <button type="button" className="btn btn-primary" onClick={() => retry()}>{w.retry}</button>
        <button type="button" className="btn" onClick={() => window.location.reload()}>{w.reload}</button>
        <Link href={localePath(locale, '/')} className="btn">{w.home}</Link>
      </>}>
        <p>{w.body}</p>
      </PageHeader>
    </div>
  )
}
