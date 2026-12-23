import Link from 'next/link'
import { getAllRecords } from '@/lib/records-data'
import { toIndexRecord, freshnessOf, VERIFICATION, FRESHNESS, type Verification, type Freshness } from '@/lib/records'
import { PageHeader, SectionTitle, VerificationPill, FreshnessTag, fmt } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { FRESHNESS_ZH_HANT, VERIFICATION_ZH_HANT } from '@/i18n/records-zh-Hant'

export const meta = {
  title: '資料溯源與核驗',
  description: 'POSI 如何賦予核驗狀態與時效狀態、排列資料來源的優先順序、處理重複記錄，以及標註小樣本。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const TIERS_ZH_HANT = [
  { name: '永久識別碼', body: 'ISSN、ISSN-L、DOI 前綴、OpenAlex 來源 ID。在任何內容被標記為已核驗之前，先與簽發登記機構核對。' },
  { name: '開放登記機構後設資料', body: 'Crossref、OpenAlex、DOAJ 與 ISSN Portal。按原樣採用，並標註所來自的登記機構。' },
  { name: '出版方自行聲明', body: '期刊所聲明的出版頻率、同儕審查模式、授權條款與國家/地區。記錄為「自行聲明」，從不記錄為觀察結果。' },
  { name: '計算值', body: '學科、評級與引文指標，由 posi-engine 依據有名稱、有版本號的規範計算。' },
]

export function Page() {
  const all = getAllRecords()
  const idx = all.map(toIndexRecord)
  const byV = idx.reduce<Record<string, number>>((a, r) => { a[r.v] = (a[r.v] ?? 0) + 1; return a }, {})
  const byF = all.reduce<Record<string, number>>((a, j) => { const f = freshnessOf(j); a[f] = (a[f] ?? 0) + 1; return a }, {})

  return (
    <div className="space-y-16">
      <PageHeader locale="zh-Hant" title="資料溯源與核驗" crumbs={[{ label: '文件', href: L('/docs/') }, { label: '資料溯源' }]}>
        <p>
          每條記錄都會說明其中有多少內容已經確認，以及最近一次變更的時間。識別碼最先查核，開放來源優先採用，任何值都不會僅因看似正確而被升級。
        </p>
      </PageHeader>

      <section aria-labelledby="verification">
        <SectionTitle id="verification" aside={`${fmt(idx.length)} 條記錄`}>核驗狀態</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>狀態</th><th>規則</th><th className="num">記錄數</th></tr></thead>
            <tbody>
              {(Object.keys(VERIFICATION) as Verification[]).map(v => (
                <tr key={v}>
                  <td className="whitespace-nowrap"><VerificationPill v={v} locale="zh-Hant" /></td>
                  <td className="text-[15px]">{VERIFICATION_ZH_HANT[v].rule}</td>
                  <td className="num">{fmt(byV[v] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          該狀態描述的是記錄的身分資訊，而非期刊的品質。標記為「待查核」的 Discovered 記錄可能描述的是一本優秀的期刊，這隻表示 POSI 尚未確認該記錄。
        </p>
      </section>

      <section aria-labelledby="freshness">
        <SectionTitle id="freshness">時效狀態</SectionTitle>
        <ul className="states">
          {(Object.keys(FRESHNESS) as Freshness[]).map(f => (
            <li key={f}>
              <div>
                <FreshnessTag f={f} locale="zh-Hant" />
                <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{FRESHNESS_ZH_HANT[f].rule}</p>
              </div>
              <b>{fmt(byF[f] ?? 0)}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
          期刊記錄採用 6 至 12 個月的時間視窗。時效狀態依據每條記錄自身的更新時間戳與資料截止日期計算，從不憑推定。
        </p>
      </section>

      <section aria-labelledby="order">
        <SectionTitle id="order">來源順序</SectionTitle>
        <ol className="lines">
          {TIERS_ZH_HANT.map(t => (
            <li key={t.name}>
              <h3 className="h3">{t.name}</h3>
              <p className="mt-1" style={{ color: 'var(--muted)' }}>{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px]">各欄位的依據列於<Link href={L('/docs/schema/')} className="tlink">記錄結構</Link>。</p>
      </section>

      <section aria-labelledby="dedup" className="doc">
        <h2 id="dedup" style={{ marginTop: 0 }}>重複記錄與身分識別</h2>
        <p>
          記錄按以下順序依據識別碼合並：ISSN-L、規範 ISSN 對、OpenAlex 來源 ID。僅憑刊名相似從不合併兩條記錄。身分遷移中發現的每組疑似重複記錄都經過即時查詢處理：合併 166 組，確認 5 組為不同期刊，沒有遺留不明確的情況。審計報告的連結見<Link href={L('/datasets/#audits')}>資料集</Link>。
        </p>
        <p>
          未知的值保持未知。未找到的 ISSN、年份、出版商或授權條款以 null 儲存，顯示為「未記錄」，從不以最佳猜測填充。
        </p>

        <h2>小樣本</h2>
        <p>
          由極少文獻計算得出的引文指標，會在每個記錄頁面上加以標註：少於 5 篇為<em>僅供參考</em>，5 至 19 篇為<em>樣本有限</em>。這些標註始終隨數值一同顯示，以免將基於三篇文章的數值當作基於三百篇文章的數值來解讀。
        </p>

        <h2>自行聲明與觀察</h2>
        <p>
          期刊關於自身的陳述（同儕審查模式、出版頻率、授權條款）與 POSI 或登記機構的觀察結果（已註冊文章、DOAJ 收錄、ISSN 註冊國家/地區）分開記錄。記錄頁面將兩者分區顯示，以免將自行聲明內容呈現為測量結果。
        </p>
      </section>
    </div>
  )
}
