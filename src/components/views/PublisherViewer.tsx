'use client'

import { PageHeader } from '@/components/db'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { publisherJsonHref, type PublisherDetail } from '@/lib/publishers'
import { PublisherView } from '@/components/PublisherView'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/PublisherViewer'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublisherViewer'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublisherViewer'
import { text as ko } from '@/i18n/pages/ko/PublisherViewer'
import { text as fr } from '@/i18n/pages/fr/PublisherViewer'
import { text as es } from '@/i18n/pages/es/PublisherViewer'
import { text as ja } from '@/i18n/pages/ja/PublisherViewer'
import type { Locale } from '@/i18n/config'

// Every publisher, in the browser from its shard: the long tail without a static page, and in a language other than
// English every publisher (the static pages are English only, see VIEWERS in i18n/alternates).
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

type State = { kind: 'loading' } | { kind: 'missing' } | { kind: 'error' } | { kind: 'ok'; publisher: PublisherDetail }
type Keyed = { id: string; state: State }

export function PublisherViewer() {
  const locale = useLocale()
  const w = WORDS[locale]
  const id = useSearchParams().get('id') ?? ''
  const [result, setResult] = useState<Keyed | null>(null)
  const state: State = !id ? { kind: 'missing' } : result?.id === id ? result.state : { kind: 'loading' }

  useEffect(() => {
    if (!id) return
    let cancelled = false
    fetch(publisherJsonHref(id))
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((rows: PublisherDetail[]) => {
        if (cancelled) return
        const p = rows.find(x => x.slug === id)
        setResult({ id, state: p ? { kind: 'ok', publisher: p } : { kind: 'missing' } })
      })
      .catch(() => { if (!cancelled) setResult({ id, state: { kind: 'error' } }) })
    return () => { cancelled = true }
  }, [id])

  if (state.kind === 'ok') return <PublisherView p={state.publisher} />

  if (state.kind === 'loading') {
    return (
      <div className="band animate-pulse" data-tone="olive" aria-busy="true" aria-label={w.loading} />
    )
  }

  return (
    <PageHeader tone="olive" art="gap" locale={locale} title={state.kind === 'error' ? w.errorTitle : w.missingTitle}
      actions={<Link href={localizedHref(locale, '/publishers/')} className="btn btn-primary">{w.browse}</Link>}>
      <p>{state.kind === 'error' ? w.errorBody : id ? w.missingBody(id) : w.noKey}</p>
    </PageHeader>
  )
}
