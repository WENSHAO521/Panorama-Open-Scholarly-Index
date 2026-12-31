import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'

export const meta = {
  title: '利益相反',
  description: 'Panorama Scholarly Group は POSI を発行するとともに、学術誌も発行しています。該当する学術誌と適用される保護措置を開示します。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length
  
  return (
    <div>
      <PageHeader locale="ja" title="利益相反" crumbs={[{ label: 'POSI', href: L('/') }, { label: '概要', href: L('/about/') }, { label: '利益相反' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd. は POSI を発行するとともに、学術誌も発行しています。コア収録誌 {core} 誌のうち {psg.length} 誌は Panorama Scholarly Group が発行しています。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">保護措置</h2>
          <ul>
            <li>Panorama Scholarly Group が発行する学術誌は、他のすべての学術誌と同じ PQF 基準で評価し、重み付けの調整は行いません。</li>
            <li>順位、パーセンタイルおよび四分位は、バージョン管理された計算コードが登録機関のデータから算出します。定期計算以外の変更は、根拠とともに公開の登録簿に記録しなければなりません。</li>
            <li>すべての評価は公開された根拠に基づき、学術誌のウェブサイト、Crossref および OpenAlex のレコードと照合して誰でも確認できます。</li>
            <li>この関係は概要ページと本ページで開示し、該当する学術誌を以下に掲載しています。</li>
          </ul>
          <p>これらの学術誌に関する結果を解釈する際は、この関係を考慮してください。投稿先を選ぶ際に、POSI の結果のみに依拠することは避けてください。</p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Panorama Scholarly Group が発行する学術誌</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>学術誌</th><th>ISSN</th></tr></thead>
              <tbody>
                {psg.map(j => (
                  <tr key={j.id}>
                    <td><Link href={L(`/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                    <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RelatedPartySections locale="ja" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">懸念の申し立て</h2>
          <p>
            学術誌の評価に関する懸念は <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> にお送りください。<Link href={L('/editorial-policy/#appeals')}>編集方針</Link>に定める異議申し立ての手続きに従って対応します。
          </p>
        </section>
      </div>
    </div>
  )
}
