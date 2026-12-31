import Link from 'next/link'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '利益衝突聲明',
  description: 'Panorama Scholarly Group 既出版 POSI，也出版學術期刊。本聲明列出這些期刊及所適用的保障措施。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length

  return (
    <div>
      <PageHeader locale="zh-Hant" title="利益衝突聲明" crumbs={[{ label: 'POSI', href: L('/') }, { label: '關於', href: L('/about/') }, { label: '利益衝突聲明' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd. 既出版 POSI，也出版學術期刊。在 {core} 本核心合集期刊中，有 {psg.length} 本由 Panorama Scholarly Group 出版。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">保障措施</h2>
          <ul>
            <li>Panorama Scholarly Group 出版的期刊與其他所有期刊一樣，按相同的 PQF 標準評估，不作任何權重調整。</li>
            <li>排名、百分位與分區均由帶版本號的計算程式碼依據登記機構資料生成。例行計算以外的任何更改，都必須連同證據記入公開登記冊。</li>
            <li>每項評估都基於公開證據，任何人都可以對照期刊網站及其 Crossref 與 OpenAlex 記錄進行查核。</li>
            <li>此關係已在「關於」頁面及本頁披露，相關期刊列於下表。</li>
          </ul>
          <p>
            讀者在解讀這些期刊的結果時應考慮這一關係，選擇投稿期刊時也不應僅依賴 POSI 的結果。
          </p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Panorama Scholarly Group 出版的期刊</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>期刊</th><th>ISSN</th></tr></thead>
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

        <RelatedPartySections locale="zh-Hant" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">提出疑慮</h2>
          <p>
            對任何期刊評估的疑慮，可傳送至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>，並按
            <Link href={L('/editorial-policy/#appeals')}>編輯政策</Link>中的申訴程序處理。
          </p>
        </section>
      </div>
    </div>
  )
}
