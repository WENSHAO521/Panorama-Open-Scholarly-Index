import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PosiGrades } from '@/components/PosiGrades'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { ZONE_SHARE } from '@/lib/evaluation/display'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { localizedHref } from '@/i18n/alternates'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: '如何解讀 POSI 等級',
  description: 'POSI 等級徽章：核心合集層級、AJR 評級、引文分區與 POSI Zone 的含義及評定方式。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const ZONE_SHARE_ZH_HANT: Record<string, string> = { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '後 50%' }

const PARTS_ZH_HANT: [string, string, string, React.ReactNode][] = [
  ['層級', 'Core · Indexed', 'Core（核心合集）期刊經申請認證並通過 PQF 編輯評估。其他所有在 Crossref 或 OpenAlex 登記的期刊均為 Indexed（收錄），包括曾獲認證、但在 PQF 複審中未達標的期刊。', <Link key="t" href={L('/editorial-policy/#certification')}>編輯政策</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), '依據公開證據給出的絕對生命週期評級，僅適用於核心合集期刊。它不是分區：多本期刊可以獲得相同評級。', <Link key="a" href={L('/ratings/')}>AJR 評級</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', '引文分區：期刊在其 PSC 學科類別內的 PNCI 百分位，均分為四檔。', <Link key="q" href={L('/methodology/#quartiles')}>引文分區</Link>],
  ['Zone', `${Object.keys(ZONE_SHARE).join(' · ')}`, `POSI Zone：對同一百分位的分層解讀。${Object.keys(ZONE_SHARE).map(z => `Zone ${z} 為${ZONE_SHARE_ZH_HANT[z]}`).join('；')}。`, <Link key="z" href={L('/methodology/#zones')}>POSI Zone</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="如何解讀 POSI 等級" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評價方法', href: L('/methodology/') }, { label: 'POSI 等級' }]}>
        <p className="max-w-[68ch]">
          POSI 中的每本期刊都帶有一枚等級徽章，在所有頁面上保持一致：依次為收錄層級、AJR 評級（僅核心合集期刊），以及已評定的引文分區與 POSI Zone。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">示例</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hant" size="md" tier="core" ajr="A−" quartile="Q1" zone={1} />
            <span style={{ color: 'var(--muted)' }}>已認證期刊，已評級並已排名</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hant" size="md" tier="indexed" quartile="Q3" zone={3} />
            <span style={{ color: 'var(--muted)' }}>收錄期刊，已排名，未評級</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hant" size="md" tier="indexed" showEmpty />
            <span style={{ color: 'var(--muted)' }}>收錄期刊，尚未排名</span>
          </div>
        </div>

        <h2 id="parts">各部分含義</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>部分</th><th>取值</th><th>含義</th><th>方法</th></tr></thead>
            <tbody>
              {PARTS_ZH_HANT.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="取值" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="含義" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="方法" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          某一部分在評定之前不顯示或顯示為短橫線。{!RANKING_AVAILABLE && '基於 PNCI-1.0 的首期引文排名將在下一個資料週期計算，在此之前任何期刊都沒有 C-Q 或 Zone。'}暫定值標有「暫定」字樣。
        </p>

        <h2 id="not">POSI 等級不是什麼</h2>
        <ul>
          <li>
            POSI 等級不是 Web of Science 或 Scopus 的標籤，與兩者均無關聯。POSI 不記錄期刊是否被 SCIE、SSCI、AHCI 或 ESCI 收錄；每個期刊頁面都提供 Clarivate Master Journal List 的連結以供查詢。對於 Scopus，每個期刊頁面會顯示 Elsevier 公開的 Scopus 來源清單中所載的期刊狀態及清單日期，並連結至該期刊的 Scopus 頁面。對於 PubMed，頁面會顯示期刊是否在 NLM 的 PubMed 引用期刊清單中，並連結至其 NLM Catalog 記錄（其中註明 MEDLINE 收錄情況）。
          </li>
          <li>POSI 等級描述的是期刊，而非單篇文章或研究人員。詳見<Link href={L('/responsible-use/')}>負責任使用</Link>。</li>
          <li>任何出版商、編輯或資助方都無法手工更改等級。詳見<Link href={L('/editorial-policy/')}>編輯政策</Link>。</li>
        </ul>
      </div>
    </div>
  )
}
