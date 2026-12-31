'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Translate } from '@phosphor-icons/react/dist/ssr'
import { HTML_LANG, LANGUAGE_NAME, LOCALES, stripLocale, type Locale } from '@/i18n/config'
import { availableLocales, localizedHref, viewerHref } from '@/i18n/alternates'
import { useLocale, useMessages } from '@/i18n/LocaleProvider'
import { LocalizedLink } from './LocalizedLink'

// The current language's label in the bar; the menu shows the full names.
const SHORT_NAME: Record<Locale, string> = { en: 'EN', 'zh-Hans': '简中', 'zh-Hant': '繁中', ko: '한국어', ja: '日本語', es: 'Español', fr: 'Français' }

/**
 * Language menu in the header bar: a link to every language, named in that language. A link goes to the same page
 * in that language when the page is translated, or to the viewer that shows it in that language (a publisher or journal
 * record page, see viewerHref), otherwise to that language's home page (see TRANSLATED_PATHS), so a reader can always
 * reach every interface from wherever they are. On the same page the query string goes along,
 * since pages such as the journal profile (/journal/?issn=…) are chosen by it.
 */
export function LanguageSwitcher() {
  const { header } = useMessages()
  const locale = useLocale()
  const router = useRouter()
  const path = stripLocale(usePathname() || '/')
  const here = availableLocales(path) as Locale[] // the registry only lists the languages in config
  const ref = useRef<HTMLDetailsElement>(null)
  const close = () => { if (ref.current) ref.current.open = false }

  // A press outside the menu closes it.
  useEffect(() => {
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close() }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])

  return (
    <details
      ref={ref}
      className="relative"
      onKeyDown={e => { if (e.key === 'Escape' && ref.current?.open) { close(); ref.current.querySelector('summary')?.focus() } }}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close() }}
    >
      <summary className="chrome-btn list-none cursor-pointer" aria-label={`${SHORT_NAME[locale]}, ${header.language}: ${LANGUAGE_NAME[locale]}`} title={header.language}>
        <Translate aria-hidden="true" />
        <span>{SHORT_NAME[locale]}</span>
      </summary>
      <ul className="menu absolute right-0 mt-2 z-20 w-44">
        {LOCALES.map(l => {
          const target = here.includes(l) ? path : viewerHref(l, path) ?? '/'
          return (
            <li key={l}>
              <LocalizedLink
                href={target}
                locale={l}
                lang={HTML_LANG[l]}
                hrefLang={HTML_LANG[l]}
                aria-current={l === locale ? 'true' : undefined}
                onClick={e => {
                  close()
                  const { search, hash } = window.location
                  if (target !== path || !(search || hash) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                  e.preventDefault()
                  router.push(`${localizedHref(l, target)}${search}${hash}`)
                }}
              >
                {LANGUAGE_NAME[l]}
              </LocalizedLink>
            </li>
          )
        })}
      </ul>
    </details>
  )
}
