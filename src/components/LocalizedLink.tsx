'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { useLocale } from '@/i18n/LocaleProvider'

/**
 * next/link with a language's prefix on internal addresses: the current language's, or `locale` when given (the
 * language switcher). English has no prefix, so its addresses are unchanged; a page not yet translated is linked
 * in English (localizedHref).
 */
export function LocalizedLink({ href, locale, ...rest }: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch' | 'replace' | 'scroll'> & { href: string; locale?: Locale }) {
  const current = useLocale()
  return <Link href={localizedHref(locale ?? current, href)} {...rest} />
}
