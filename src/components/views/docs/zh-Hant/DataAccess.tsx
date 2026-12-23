import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '資料來源與取得',
  description: 'POSI 資料的來源、更新頻率，以及下載與再利用方式。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const SOURCES_ZH_HANT = [
  ['Crossref', '期刊清單、ISSN、DOI 數量、文章後設資料、用於 PNCI 與 PCS 的文獻級被引次數、證書查核', '每日'],
  ['OpenAlex', '期刊概況、主題、逐年產出與被引、h 指數、開放取用與 DOAJ 狀態、文獻檢索', '每日；檢索為即時'],
  ['DataCite', '併入文獻檢索的記錄；DOI 在 DataCite 註冊的期刊（含 Zenodo）的文章，用於其期刊文獻清單，並在 Crossref 無其文獻時用於 AJR 文章資料與 PCS；OpenAlex 無法回應時用於文獻頁面', '檢索與清單為即時；AJR 與 PCS 隨每次執行更新'],
  ['Zenodo', '併入文獻檢索的記錄；上述來源無法回應時，文獻頁面使用 Zenodo 記錄（含檔案與授權條款）', '即時'],
  ['期刊網站', 'AJR 證據：編輯治理、同行評議、研究誠信與透明度政策', '每月，核心合集'],
  ['POSI 編輯部', '核心合集記錄、PQF 評估、經核實的分類、認證決定', '每次作出決定時'],
]

const FORMATS_ZH_HANT = [
  ['期刊目錄', '按學科類別提供 CSV', <Link key="j" href={L('/journals/')}>期刊</Link>],
  ['引文排名', '按 PSC 類別提供 CSV 與 JSON', <Link key="r" href={L('/rankings/')}>排名</Link>],
  ['期刊記錄', '每條記錄一個 JSON', <Link key="d" href={L('/datasets/')}>資料下載</Link>],
  ['文獻檢索結果', 'CSV、BibTeX 與 RIS', <Link key="p" href={L('/publications/')}>文獻</Link>],
  ['完整資料快照', 'JSON，帶版本號', <Link key="s" href={L('/datasets/')}>資料下載</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="資料來源與取得" crumbs={[{ label: '文件', href: L('/docs/') }, { label: '資料來源與取得' }]}>
        <p className="max-w-[68ch]">POSI 資料的來源、更新頻率，以及下載與再利用方式。</p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="sources">
          <h2 id="sources">資料來源</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>來源</th><th>用途</th><th>更新頻率</th></tr></thead>
              <tbody>
                {SOURCES_ZH_HANT.map(([s, u, f]) => (
                  <tr key={s}><td className="font-medium whitespace-nowrap">{s}</td><td className="text-[15px]">{u}</td><td className="text-[15px] min-w-[120px]">{f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            記錄中的每個值都註明其來源。登記機構資料按登記機構所載原樣顯示；出版方陳述標註為「自行聲明」。詳見<Link href={L('/docs/provenance/')}>資料溯源與核驗</Link>。
          </p>
        </section>

        <section aria-labelledby="formats">
          <h2 id="formats">下載</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>資料</th><th>格式</th><th>位置</th></tr></thead>
              <tbody>
                {FORMATS_ZH_HANT.map(([d, f, w]) => (
                  <tr key={d as string}><td className="font-medium whitespace-nowrap">{d}</td><td className="text-[15px]">{f}</td><td className="text-[15px]">{w}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            欄位定義見<Link href={L('/docs/schema/')}>記錄結構</Link>。每份下載檔案都註明其所依據的評價方法版本與生成日期。
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">授權與署名</h2>
          <p>
            POSI 資料以 CC BY 4.0 授權發布。引用格式：<em>Panorama Open Scholarly Index (POSI), Panorama Scholarly Group Ltd., accessed [date]</em>。第三方後設資料保留其原始授權：OpenAlex 資料為 CC0，Crossref 後設資料可無限制使用。
          </p>
        </section>

        <section aria-labelledby="api">
          <h2 id="api">開發者 API</h2>
          <p>
            POSI 沒有查詢伺服器，也不需要 API 金鑰。開發者介面是版本化靜態資料層{' '}
            <span className="font-mono text-[14px]">data.posi.panorama-sg.com</span>，由{' '}
            <a href="/openapi.json">OpenAPI 3.1 文件</a>描述：從{' '}
            <span className="font-mono text-[14px]">/current.json</span> 開始，讀取快照或正式發布版的
            manifest 了解溯源與方法版本，用 <span className="font-mono text-[14px]">SHA256SUMS</span>{' '}
            校驗檔案，再整份下載資料集合。服務端不提供過濾、檢索或分頁，請在客戶端處理。帶日期的快照
            不是正式發布版——可復現工作請引用發布版識別碼（例如 POSI-R-2026.1）。缺失值為空缺或 null，
            從不以零填充。
          </p>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">更正</h2>
          <p>
            登記機構資料須在源頭更正：出版商透過其會員帳戶更新 Crossref，OpenAlex 則透過其支援表單受理更正。POSI 會在下一次每日更新時同步變更。POSI 記錄與分類的更正，請傳送郵件至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>。
          </p>
        </section>
      </div>
    </div>
  )
}
