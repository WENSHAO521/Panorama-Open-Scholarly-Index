'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { PageHeader } from '@/components/db'
import { useLocale } from '@/i18n/LocaleProvider'
import { localePath, type Locale } from '@/i18n/config'

const en = {
  title: 'This page stopped working', retry: 'Try again', reload: 'Reload the page', home: 'Home',
  body: 'Something went wrong while showing this page. Try again; if you are using your browser’s translation, reloading the page and translating it again usually helps.',
}
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': {
    title: '页面出错了', retry: '重试', reload: '刷新页面', home: '首页',
    body: '显示此页面时出现问题。请重试；如果您正在使用浏览器的翻译功能，刷新页面后重新翻译通常可以解决。',
  },
}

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
