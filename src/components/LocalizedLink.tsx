'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { stripLocale, type Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { useLocale } from '@/i18n/LocaleProvider'

/**
 * next/link with a language's prefix on internal addresses: the current language's, or `locale` when given (the
 * language switcher). English has no prefix, so its addresses are unchanged; a page not yet translated is linked
 * in English (localizedHref).
 *
 * To and from the home page it is a plain link: that page loads the design kit's own style sheets and scripts
 * (public/assets), which a client-side navigation would neither start on the way in nor remove on the way out.
 */
export function LocalizedLink({ href, locale, ...rest }: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch' | 'replace' | 'scroll'> & { href: string; locale?: Locale }) {
  const current = useLocale()
  const to = localizedHref(locale ?? current, href)
  const path = stripLocale(usePathname() || '/')
  if (path === '/' || href === '/') return <a href={to} {...(rest as ComponentProps<'a'>)} />
  return <Link href={to} {...rest} />
}
