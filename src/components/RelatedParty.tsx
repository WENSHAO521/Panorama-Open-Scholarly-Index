// The independent-review and publishing-partner sections of /coi/ (posi-data GOVERNANCE-1.0.md § 2 and § 5). The notice
// on a related party's journal record is in RecordView.
import Link from 'next/link'
import { getCoreCollection } from '@/lib/data'
import { relatedPartyOf, relatedResultsReviewed } from '@/lib/governance'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { COMMON } from '@/i18n/common'
import { GOVERNANCE_WORDS } from '@/i18n/governance'

const REGISTERS = 'https://github.com/WENSHAO521/posi-data/blob/master/GOVERNANCE-1.0.md'

export function RelatedPartySections({ locale = 'en' }: { locale?: Locale }) {
  const w = GOVERNANCE_WORDS[locale]
  const partners = getCoreCollection().filter(j => relatedPartyOf(j.publisher)?.relation === 'partner').sort((a, b) => a.title.localeCompare(b.title))
  return (
    <>
      <section aria-labelledby="review">
        <h2 id="review">{w.reviewTitle}</h2>
        <p>{relatedResultsReviewed() ? w.reviewDone : w.reviewNone}</p>
        <p>{w.reviewer}{COMMON[locale].space}<a href={REGISTERS} target="_blank" rel="noopener noreferrer">{w.registers}</a></p>
      </section>
      <section aria-labelledby="partner-journals">
        <h2 id="partner-journals">{w.partnerTitle}</h2>
        <p>{w.partnerIntro}</p>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>{w.journal}</th><th>ISSN</th></tr></thead>
            <tbody>
              {partners.map(j => (
                <tr key={j.id}>
                  <td><Link href={localizedHref(locale, `/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                  <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
