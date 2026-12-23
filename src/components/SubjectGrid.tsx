import Link from 'next/link'
import type { DirCategory } from '@/lib/global-journals'
import { fmt } from './db'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { subjectName } from '@/i18n/format'

/** One hue per domain, as in the home page's subject map (posi-tokens.css). */
export const DOMAIN_COLOR: Record<string, string> = {
  P1: 'var(--posi-cat-1)', P2: 'var(--posi-cat-2)', P3: 'var(--posi-cat-3)', P4: 'var(--posi-cat-4)',
  P5: 'var(--posi-cat-5)', P6: 'var(--posi-cat-6)', P0: 'var(--posi-cat-neutral)',
}

/** Subject categories grouped by domain, each linking to its journal list; the bar is its share of the largest. */
export function SubjectGrid({ cats, count = c => c.count, query = '', locale = 'en', level: H = 'h3' }: { cats: DirCategory[]; count?: (c: DirCategory) => number; query?: string; locale?: Locale; level?: 'h2' | 'h3' }) {
  const shown = cats.filter(c => c.code !== 'unclassified' && count(c) > 0)
  const domains = [...new Map(shown.map(c => [c.domain, subjectName(locale, c.domain, c.domainName)])).entries()]
  const max = Math.max(1, ...shown.map(count))
  return (
    <div className="domains">
      {domains.map(([d, name]) => (
        <div key={d} className="domain" style={{ ['--c' as string]: DOMAIN_COLOR[d] ?? DOMAIN_COLOR.P0 }}>
          <H><i aria-hidden /><span>{name}</span></H>
          <ul>
            {shown.filter(c => c.domain === d).map(c => (
              <li key={c.code}>
                <Link href={localizedHref(locale, `/journals/subject/${c.code}/${query}`)}>
                  <span>{subjectName(locale, c.code, c.name)}</span>
                  <b>{fmt(count(c), locale)}</b>
                  <u style={{ ['--v' as string]: `${(count(c) / max) * 100}%` }} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
