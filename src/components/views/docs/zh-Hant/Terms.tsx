import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '使用條款',
  description: '使用 posi.panorama-sg.com 上的 Panorama Open Scholarly Index 所適用的條款。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="使用條款" crumbs={[{ label: 'POSI', href: L('/') }, { label: '法律資訊' }, { label: '使用條款' }]}>
        <p className="max-w-[68ch]">
          本條款適用於對 posi.panorama-sg.com（「POSI」）的使用，該網站由香港特別行政區的 Panorama Scholarly Group Ltd.（「我們」）出版。使用 POSI 即表示您同意本條款。
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          本譯文僅供參考。中文譯文與<Link href="/terms/">英文版本</Link>如有任何不一致，以英文版本為準。
        </p>

        <section aria-labelledby="service">
          <h2 id="service">1. 服務</h2>
          <p>
            POSI 是引文索引與期刊目錄。其內容將來自 Crossref 與 OpenAlex 的後設資料，與 POSI 依據已公布的<Link href={L('/methodology/')}>評價方法</Link>及<Link href={L('/editorial-policy/')}>編輯政策</Link>生成的分類、評估與排名相結合。
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">2. 資料與軟體授權</h2>
          <p>
            POSI 資料以 CC BY 4.0 授權發布：您可以在註明 POSI 的前提下再利用和再分發。第三方後設資料保留其原始授權。POSI 軟體以 MIT 授權條款發布。POSI 名稱與標誌不得以暗示獲得認可的方式使用。
          </p>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">3. 排名與證書的使用</h2>
          <p>
            <Link href={L('/responsible-use/')}>負責任使用</Link>指南構成本條款的一部分。收錄證書證明某文獻在出具之日發表於 POSI 收錄的期刊；任何人都可以透過<Link href={L('/certificate/verify/')}>證書驗證</Link>進行查核。不得篡改證書，也不得將收錄冒充為核心合集認證。
          </p>
        </section>

        <section aria-labelledby="warranty">
          <h2 id="warranty">4. 不作保證</h2>
          <p>
            POSI 按「現狀」提供。我們致力於保持記錄準確並及時更正錯誤，但不保證任何記錄、得分或排名完整、最新或沒有錯誤。登記機構資料按登記機構所提供的原樣顯示。
          </p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">5. 責任限制</h2>
          <p>
            在法律允許的最大範圍內，Panorama Scholarly Group Ltd. 對因依賴 POSI 資料、排名或證書而產生的任何損失概不負責。
          </p>
        </section>

        <section aria-labelledby="links">
          <h2 id="links">6. 外部網站</h2>
          <p>
            POSI 連結至期刊網站、DOI 解析服務及其他服務。我們對其內容或可用性不承擔責任。
          </p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">7. 適用法律與條款變更</h2>
          <p>
            本條款受香港特別行政區法律管轄。條款變更將在本頁公布。如有疑問，請傳送郵件至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>。
          </p>
        </section>
      </div>
    </div>
  )
}
