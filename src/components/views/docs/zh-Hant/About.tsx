import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

export function Page({ core, psg }: Data) {
  const L = (p: string) => localizedHref('zh-Hant', p)
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">服務內容</h2>
        <p>POSI 提供以下服務，全部免費開放，無需註冊：</p>
        <ul>
          <li><Link href={L('/publications/')}>文獻檢索</Link>：覆蓋逾 3 億篇文獻，支援引文匯出，並提供開放取用版本連結。</li>
          <li><Link href={L('/journals/')}>期刊目錄</Link>：涵蓋全部收錄期刊。每種期刊均設有獨立記錄頁，列明其識別碼、逐年發文量與被引量、學科分類、研究主題及排名。</li>
          <li><Link href={L('/core-collection/')}>核心合集</Link>：由申請認證並通過編輯審查的期刊組成。</li>
          <li><Link href={L('/rankings/')}>期刊引文排名</Link>：在各學科類別內按 PNCI 排名，列出引文排名、百分位、引文分區（C-Q1 至 C-Q4）與 POSI Zone。</li>
          <li><Link href={L('/certificate/')}>收錄證書</Link>：向作者出具，任何人均可核驗。</li>
          <li><Link href={L('/datasets/')}>資料下載</Link>：期刊目錄、排名與期刊記錄。</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">收錄範圍</h2>
        <p>
          POSI 以期刊為收錄對象，不收錄單篇投稿。期刊凡擁有 ISSN，並在 Crossref 註冊或由 OpenAlex 描述，即予收錄。全部收錄期刊均列入期刊目錄；其中引文資料達到最低要求者，同時列入引文排名。核心合集為獨立層級，期刊須提出認證申請方可入選。相關規則詳見<Link href={L('/editorial-policy/')}>編輯政策</Link>。
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">資料來源與更新週期</h2>
        <p>
          期刊後設資料取自 Crossref 與 OpenAlex，每日更新；文獻檢索另外查詢 DataCite 與 Zenodo。引文排名每年 12 月發布一次；核心合集期刊的 AJR 評級每月複核一次。兩者均依據有版本號的評價方法進行，詳見<Link href={L('/methodology/')}>評價方法</Link>。
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">獨立性與公正性</h2>
        <p>
          POSI 獨立於 Web of Science、Scopus 與 DOAJ。期刊是否被上述或其他任何服務收錄，與其能否被 POSI 收錄、能否入選核心合集以及任何評分或排名均無關聯。排名由有版本號的計算程式碼生成，任何出版商、編輯、贊助方或工作人員均無法人工修改已發布的結果。
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">利益衝突</h2>
        <p>
          Panorama Scholarly Group Ltd. 既是 POSI 的出版方，也是學術期刊的出版商。在 {core} 種核心合集期刊中，有 {psg} 種由 Panorama Scholarly Group 出版。上述期刊與其他所有期刊適用相同的審查標準。敬請使用者在使用時考慮這一關係。相關期刊列於<Link href={L('/coi/')}>利益衝突聲明</Link>。
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">授權條款</h2>
        <p>
          POSI 為開源專案。POSI 資料以 CC BY 4.0 授權條款發布，軟體以 MIT 授權條款發布。第三方後設資料仍適用其原有授權：OpenAlex 資料以 CC0 發布，Crossref 後設資料可無限制使用。
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">出版方與聯絡方式</h2>
        <address className="not-italic mt-3">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>
          來函將於兩至三個工作日內獲確認回覆；認證審查於十至二十個工作日內完成。各類請求所應使用的郵件主題，詳見<Link href={L('/contact/')}>聯絡我們</Link>。
        </p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">合理使用</h2>
        <p>
          期刊排名的評價對象為期刊，不衡量單篇論文或研究人員個人的水準，不應作為聘任、晉升或資助決定的唯一依據。詳見<Link href={L('/responsible-use/')}>負責任使用</Link>。
        </p>
      </section>
    </div>
  )
}
