import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E: Early-stage Journal Rating',
  description: 'AJR-E rates journals 12–59 months after first publication on seven evidence-based dimensions, as an AJR Score (0–100) and an AJR Rating (A+ to D).',
}

export function Page() {
  return (
    <div>
      <PageHeader title="AJR-E: Early-stage Journal Rating" crumbs={[{ label: 'POSI', href: '/' }, { label: 'AJR', href: '/ratings/' }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">For journals 12–59 months after their first publication (<code>AJR-E-1.2</code> from the October 2026 rerate; <code>AJR-E-1.1</code> before).</p>
      </PageHeader>
      <div className="doc">
        <h2 id="dimensions">Dimensions</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>Dimension</th><th className="num">Points</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p]) => <tr key={d}><td>{d}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          A score is published when the evidence coverage is sufficient: from 80% it is official, from 60% provisional
          (shown and marked). Below that, or with too small an article sample, the journal is not rated and the reason
          is shown. Scores are computed from evidence only; no score is set by hand.
        </p>
        <AjrCommon />
        <p><Link href="/ratings/mature/">AJR-M</Link> applies from 60 months.</p>
      </div>
    </div>
  )
}
