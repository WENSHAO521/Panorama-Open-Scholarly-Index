import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { MAX_DOIS } from '@/lib/certificate'
import { ZONES_VERSION } from '@/lib/zones'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '證書說明',
  description: 'POSI 收錄證書載明的內容、編號的生成方式，以及無需伺服器即可完成驗證的方法。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div className="max-w-[820px]">
      <PageHeader locale="zh-Hant" title="證書說明" crumbs={[{ label: '文件', href: L('/docs/') }, { label: '證書' }]}>
        <p>
          收錄證書證明特定文獻已被 Panorama Open Scholarly Index 收錄，並註明每篇文獻是否發表於核心合集期刊。<Link href={L('/certificate/')} className="tlink">在此出具證書</Link>，免費且即時生成。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 style={{ marginTop: 0 }}>POSI 收錄哪些內容</h2>
        <p>
          POSI 收錄所有在 Crossref 或 DataCite 註冊了 DOI、或在 OpenAlex 中有來源記錄的期刊。每個 DOI 都會在 doi.org 所指明的登記機構處查核。滿足以下條件之一的文獻即視為已收錄：Crossref 將其 DOI 登記為某期刊 ISSN 下的期刊文章；DataCite（或對 Zenodo DOI 而言的 Zenodo）將其登記為屬於某個有 ISSN 期刊的期刊文章；或在前述均不滿足時，OpenAlex 記錄其來源為某期刊。圖書、章節、資料集與預印本不屬於期刊文獻，不予認證；記錄中未註明期刊 ISSN 的期刊文章也不予認證。
        </p>
        <p>
          Google Scholar 沒有公開 API，也不允許自動查詢，因此無法納入查核。查核結果會為每篇文獻提供 Google Scholar 檢索連結，您可以手動確認其是否被收錄。
        </p>
        <p>
          在收錄範圍內，申請認證並通過 PQF 編輯評估的期刊構成<Link href={L('/core-collection/')}>核心合集</Link>。證書會註明每篇文獻所載期刊的狀態：<strong>Core Collection</strong>（核心合集）或 <strong>Indexed</strong>（收錄）。
        </p>

        <h2>證書包含的內容</h2>
        <ul>
          <li>證書編號、出具日期，以及查核所依據的資料快照。</li>
          <li>申請人、所屬機構與用途，完全按出具人輸入的內容顯示，未經核實。</li>
          <li>每篇已收錄文獻的題名、作者、期刊、卷、期、頁碼、年份、DOI、ISSN、收錄所依據的登記機構、登記號、期刊狀態，以及出具當日登記機構記錄的被引次數。</li>
          <li>用於驗證的QR 碼與網址。</li>
        </ul>
        <p>一次最多可查核 {MAX_DOIS} 個 DOI。未被收錄的 DOI 只計數，不列出。證書以英文出具。</p>

        <h2>編號如何生成</h2>
        <p>
          <strong>證書編號</strong>（<code>PC-XXXX-XXXX-XXXX</code>）取 <code>POSI-CERT-2|出具日期|快照|DOI 清單</code> 的 SHA-256 值的前 12 位十六進位數字，其中 DOI 轉為小寫並排序。<strong>登記號</strong>（<code>POSI-A-XXXXX-XXXXX</code>）取小寫 DOI 的 SHA-256 值的前 10 位十六進位數字，因此無論其期刊狀態如何變化，文獻的登記號保持不變。兩者均為確定性計算，任何人都可以重新計算；程式碼見 <code>src/lib/certificate.ts</code>。
        </p>

        <h2>驗證方式</h2>
        <p>驗證不依賴已出具證書的登記冊，而是依據證書內容重新推導：</p>
        <ul>
          <li>依據連結中的日期、快照與 DOI 清單重新計算證書編號。編號不一致即表示證書被篡改。</li>
          <li>每個 DOI 都會對照 Crossref、DataCite、Zenodo、OpenAlex 及目前 POSI 索引重新查核。出具後的變化（例如期刊退出核心合集）會一併報告。</li>
        </ul>
        <p>
          由於每次都會重新查核事實，凡是聲稱某文獻已收錄而實際未收錄的證書，無論由誰製作，都無法通過驗證。打印的姓名與用途不包含在連結中，也不經核實；依賴證書的一方應另行核實身分。
        </p>

        <h2 id="zone-certificates">POSI 分區證書</h2>
        <p>
          <Link href={L('/certificate/zone/')}>POSI 分區證書</Link>（zone certificate）證明期刊在目前引文排名中的 <Link href={L('/methodology/#zones')}>POSI Zone</Link>，即其 PNCI 百分位在所屬 PSC 學科類別內所處的分區（Zone 1：前 5%；Zone 2：前 5%–20%；Zone 3：前 20%–50%；Zone 4：後 50%）。凡擁有<strong>正式</strong> Zone（在至少有 50 本已排名期刊的類別中獲得正式排名）的期刊，均可在期刊概況頁面出具，無需申請。
        </p>
        <ul>
          <li>類別、Zone、引文排名、類別規模、百分位與引文分區。</li>
          <li>期刊刊名、出版商、ISSN 與 POSI ID、其 PNCI，以及所依據的排名快照、資料快照與分區規則（<code>{ZONES_VERSION}</code>）。</li>
        </ul>
        <p>
          <strong>證書編號</strong>（<code>PZ-XXXX-XXXX-XXXX</code>）取 <code>POSI-ZONE-CERT-2|分區規則|出具日期|POSI ID|版次年份|類別|Zone</code> 的 SHA-256 值的前 12 位十六進位數字。驗證時依據期刊目前的排名記錄重新計算。編號刻意不包含名次，因此只要 Zone 不變，證書就保持有效；Zone 發生變化，或版次年份隨每年 12 月的新年度版次更替時，證書即不再通過驗證。程式碼見 <code>src/lib/zone-certificate.ts</code>。
        </p>
        <p>
          2026 年 9 月 28 日之前出具的證書載明的是已停用的、基於 PCS 的試行分區（<code>POSI-ZONES-1.0</code>、<code>POSI-ZONE-CERT-1</code>）。該排名已撤回，因此這些證書不再通過驗證。
        </p>

        <h2>適當使用</h2>
        <p>
          證書記錄的是收錄狀態或排名位置，並非對文獻或期刊品質的評估。詳見<Link href={L('/responsible-use/')}>負責任使用</Link>。
        </p>
      </div>
    </div>
  )
}
