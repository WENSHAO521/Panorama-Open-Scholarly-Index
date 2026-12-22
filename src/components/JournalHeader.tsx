// The opening of a journal's page: its bound volume standing on the edge of a colour band, with the title, publisher,
// identifiers and POSI grades beside it. Shared by the certified record and the profile.

import { PageLink } from './PageLink'
import type { Locale } from '@/i18n/config'
import { Binding } from './Binding'

export function JournalHeader({ title, id, issn, publisher, note, ids, grades, crumbs, actions, locale = 'en' }: {
  title: string
  /** Picks the volume's cloth and pattern, so it matches the journal's row in the lists. */
  id: string
  issn?: string | null
  publisher: string
  note?: React.ReactNode
  ids: string[]
  grades: React.ReactNode
  crumbs: { label: string; href: string }[]
  actions: React.ReactNode
  locale?: Locale
}) {
  return (
    <header className="band volume" data-tone="blue">
      <Binding id={id} title={title} issn={issn} />
      <div className="band__text">
        <nav aria-label={locale === 'zh-Hans' ? '面包屑导航' : 'Breadcrumb'} className="crumbs">
          {crumbs.map(c => <PageLink key={c.href} href={c.href}>{c.label}</PageLink>)}
        </nav>
        <h1 lang={locale === 'zh-Hans' ? 'en' : undefined}>{title}</h1>
        <p className="volume__pub">{publisher}</p>
        {note && <p className="volume__note">{note}</p>}
        <p className="volume__ids">{ids.map(x => <span key={x}>{x}</span>)}</p>
        {grades}
        <div className="band__actions">{actions}</div>
      </div>
    </header>
  )
}
