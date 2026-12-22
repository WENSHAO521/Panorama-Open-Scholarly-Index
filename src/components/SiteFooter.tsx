'use client'

import { Logo } from './SiteHeader'
import { LocalizedLink } from './LocalizedLink'
import { footerNav } from '@/lib/site-nav'
import { useMessages } from '@/i18n/LocaleProvider'

/** The footer, the same on every page: the logo and what POSI is, the main links, then the licence line. */
export function SiteFooter({ year }: { year: number }) {
  const m = useMessages()
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__about">
            <LocalizedLink href="/" aria-label={m.header.homeLabel} className="brand"><Logo full /></LocalizedLink>
            <p>{m.footer.blurb}</p>
          </div>
          <div className="foot__cols">
            {footerNav(m.nav).map(col => (
              <nav key={col.title} aria-label={col.title}>
                <p className="foot__title">{col.title}</p>
                <ul>
                  {col.links.map(l => <li key={l.href}><LocalizedLink href={l.href}><span>{l.label}</span></LocalizedLink></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="foot__legal">
          <p>
            &copy; {year} {m.footer.copyrightLead}{' '}
            <a className="foot__licence" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">{m.footer.licenceName}</a>{m.footer.copyrightTail}
          </p>
          <p>{m.footer.independence}</p>
        </div>
      </div>
    </footer>
  )
}
