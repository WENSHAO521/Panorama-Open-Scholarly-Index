import Link from 'next/link'
import type { ComponentProps } from 'react'
import { stripLocale } from '@/i18n/config'

/**
 * next/link for an address already localised, except to the home page, which is a full page load: it starts the
 * design kit's scripts (public/assets), and they run once per document (see LocalizedLink).
 */
export function PageLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch' | 'replace' | 'scroll'> & { href: string }) {
  if (stripLocale(href) === '/') return <a href={href} {...(rest as ComponentProps<'a'>)} />
  return <Link href={href} {...rest} />
}
