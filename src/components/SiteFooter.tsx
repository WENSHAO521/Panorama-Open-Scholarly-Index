'use client'

import { usePathname } from 'next/navigation'
import { Logo } from './SiteHeader'
import { LocalizedLink } from './LocalizedLink'
import { footerNav } from '@/lib/site-nav'
import { stripLocale } from '@/i18n/config'
import { useMessages } from '@/i18n/LocaleProvider'

/** The footer of every page. On the home page it also carries the closing line, and the two make one screen. */
export function SiteFooter({ year }: { year: number }) {
  const m = useMessages()
  const onHome = stripLocale(usePathname() || '/') === '/'
  const columns = footerNav(m.nav)
  const links = (
    <div className={onHome ? 'closing__links footer__links' : 'footer__links'}>
      <div className="footer__cols">
        {!onHome && (
          <div className="footer__about">
            <LocalizedLink href="/" className="brand"><Logo full /></LocalizedLink>
            <p>{m.footer.blurb}</p>
          </div>
        )}
        {columns.map(col => (
          <nav key={col.title} aria-label={col.title} className={`footer__col${col.links.length > 7 ? ' footer__col--two' : ''}`}>
            <p className="footer__title">{col.title}</p>
            <ul>
              {col.links.map(l => <li key={l.href}><LocalizedLink href={l.href}><span>{l.label}</span></LocalizedLink></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer__legal">
        <p>
          &copy; {year} {m.footer.copyrightLead}{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">{m.footer.licenceName}</a>{m.footer.copyrightTail}
        </p>
        <p>{m.footer.independence}</p>
      </div>
    </div>
  )
  if (!onHome) return <footer className="footer"><div className="wrap">{links}</div></footer>
  return (
    <footer className="footer closing" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">{m.footer.closeTitle}</h2>
              <p className="t-lead">{m.footer.openSource}</p>
            </div>
            <LocalizedLink href="/journals/" className="btn btn--primary">{m.header.searchJournals}</LocalizedLink>
          </div>
          <p className="close__word" aria-hidden="true">Panorama</p>
        </div>
        {links}
      </div>
    </footer>
  )
}
