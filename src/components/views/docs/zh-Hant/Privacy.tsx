import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: '隱私權政策',
  description: 'posi.panorama-sg.com 如何處理個人資料：無 Cookie 的造訪統計、託管服務、您的瀏覽器向登記機構發出的請求、電子郵件、您的權利，以及如何聯絡 POSI。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="隱私權政策" crumbs={[{ label: 'POSI', href: L('/') }, { label: '法律資訊' }, { label: '隱私權政策' }]}>
        <p className="max-w-[68ch]">
          本政策說明您使用 posi.panorama-sg.com（「POSI」）時會處理哪些個人資料、處理的原因與期限、還有誰會接收這些資料，以及您享有的權利。最後更新於 2026 年 12 月 23 日。
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          本譯文僅供參考。中文譯文與<Link href="/privacy/">英文版本</Link>如有任何不一致，以英文版本為準。
        </p>

        <section aria-labelledby="controller">
          <h2 id="controller">1. 責任方</h2>
          <p>
            POSI 由香港特別行政區的 Panorama Scholarly Group Ltd.（「我們」）出版。根據香港《個人資料（私隱）條例》（第 486 章），我們是資料使用者；就歐盟及英國《通用資料保護條例》（GDPR）而言，我們是資料控制者。隱私權問題請聯絡：<a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>。
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. 概要</h2>
          <ul>
            <li>您無需註冊帳戶即可使用 POSI 的全部功能，我們也不會詢問您的身分。</li>
            <li>POSI 不設定任何自有 Cookie，不投放廣告，也不進行跨站追蹤或訪客畫像。</li>
            <li>我們使用 Cloudflare Web Analytics 統計造訪量，該服務不使用 Cookie，也不記錄檢索詞。</li>
            <li>文獻檢索由您的瀏覽器直接傳送至公開的學術登記機構，不經過 POSI。</li>
            <li>我們不出售、出租或交易個人資料。</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. 我們處理哪些資料及原因</h2>

          <h3>3.1 造訪統計</h3>
          <p>
            POSI 使用 Cloudflare Web Analytics 了解哪些頁面被使用以及頁面載入速度。頁面開啟時，一個小指令碼會傳送頁面路徑、來源頁面、瀏覽器與作業系統類型、螢幕尺寸、依據網路連線推斷的國家/地區，以及頁面載入耗時。它不設定 Cookie，不使用本機儲存空間，不對您的裝置進行指紋識別，也不會在其他網站上追蹤您。頁面地址中包含檢索詞的查詢部分不會被髮送。我們只能看到彙總後的計數，不會用其識別任何人。
          </p>

          <h3>3.2 託管與安全</h3>
          <p>
            POSI 由 Cloudflare 提供服務。為傳送頁面並防止網站被濫用，Cloudflare 會處理標準的連線資料，例如 IP 位址、請求地址、時間與瀏覽器類型。在需要區分真人與自動化流量時，Cloudflare 可能會設定一個絕對必要的安全 Cookie。POSI 本身不儲存伺服器日誌。
          </p>

          <h3>3.3 儲存在您瀏覽器中的資訊</h3>
          <p>
            有幾類資訊儲存在您自己的裝置上，從不傳送給我們：您選擇的淺色或深色主題（本機儲存空間，直至您清除為止），以及最近的文獻檢索結果（工作階段儲存空間，關閉分頁即刪除），以免重複發出相同請求。您的研究工作區——儲存的文獻、標籤、筆記、儲存的檢索與檢索歷史——只存放在您的瀏覽器中（IndexedDB），從不上傳到 POSI。
          </p>

          <h3>3.4 您的瀏覽器向學術登記機構發出的請求</h3>
          <p>
            文獻檢索、文獻頁面、引文匯出與證書查核會由您的瀏覽器直接將查詢傳送至公開服務，不經過 POSI。這些服務都會收到查詢內容及您的 IP 位址，並按其各自的隱私權政策處理：
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>服務</th><th>用途</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex（api.openalex.org）</td><td className={td}>文獻檢索與詳情、證書查核</td></tr>
                <tr><td className={td}>Crossref（api.crossref.org）</td><td className={td}>DOI 後設資料與檢索、出版後更新通知（更正、撤稿），以及 OpenAlex 無法提供結果時的備用來源</td></tr>
                <tr><td className={td}>DataCite（api.datacite.org）、Zenodo（zenodo.org）</td><td className={td}>在 Crossref 以外註冊的 DOI</td></tr>
                <tr><td className={td}>Europe PMC（www.ebi.ac.uk）、Semantic Scholar（api.semanticscholar.org）</td><td className={td}>文獻檢索，與 OpenAlex 同步檢索</td></tr>
                <tr><td className={td}>ROR（api.ror.org）</td><td className={td}>機構檢索；出版商識別碼候選來自上方的 OpenAlex</td></tr>
                <tr><td className={td}>上述服務與 POSI 資料層</td><td className={td}>服務狀態頁由您的瀏覽器向每個服務傳送一次最輕量的唯讀請求以檢查可連線性；不攜帶關於您的查詢</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>查明 DOI 的登記機構</td></tr>
                <tr><td className={td}>Open Library（openlibrary.org）、Google Books（googleapis.com）</td><td className={td}>按 ISBN 引用時取得圖書資訊</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            期刊檢索、期刊概況、排名與評價方法頁面均由 POSI 提供，不會連線至上述任何服務。
          </p>

          <h3>3.5 您傳送給我們的資訊</h3>
          <p>
            認證申請、更正及其他諮詢均透過電子郵件 posi@panorama-sg.com 傳送給我們；POSI 沒有會儲存您所填寫內容的網頁表單。我們僅將您的姓名、電子郵件地址、所屬機構與留言用於處理您的請求，涉及編輯事務時，也用於儲存所作決定的記錄。
          </p>
          <p>
            您在出具證書時輸入的姓名、所屬機構與用途，僅在您的瀏覽器中寫入證書，不會傳送給我們。
          </p>

          <h3>3.6 書目後設資料</h3>
          <p>
            與文獻一同顯示的作者姓名、ORCID iD 與所屬機構，來自出版商透過 Crossref 與 OpenAlex 公開的後設資料。POSI 顯示這些資訊以描述學術記錄。如需更正，請聯絡出版商或登記機構，詳見<Link href={L('/docs/data/#corrections')}>資料來源與取得</Link>。您也可以寫信給我們，我們會告訴您應聯絡的來源。
          </p>

          <h3 id="ai-assistant">3.7 AI 檢索助手</h3>
          <p>
            AI 檢索助手為選用功能，在您提問之前不會運作。您可在每日限額內免費使用，也可使用自己的 AI 服務 API 金鑰。
          </p>
          <p>
            免費使用：您的問題、先前的對話以及檢索到的書目記錄（含摘要）會經 POSI 在 Cloudflare 的伺服器，傳送至 Cloudflare 執行的 AI 模型（Workers AI）。POSI 不儲存這些內容，<a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare 也不會將其用於訓練 AI 模型</a>。為執行每日限額，提問次數會以由您的 IP 位址與日期產生的代碼為標識，在 Cloudflare 保存至世界協調時間 0 時。
          </p>
          <p>
            使用自己的金鑰：金鑰只存放在您的瀏覽器中：預設存於工作階段儲存空間，關閉分頁即刪除；如您選擇記住，則存於本機儲存空間，直至您移除。金鑰從不傳送給 POSI。
          </p>
          <p>
            使用自己的金鑰時，當您提問或提交檢索結果時，您的瀏覽器會將金鑰、問題、先前的對話以及檢索到的書目記錄（含摘要）直接傳送至您選擇的服務。該服務同時會收到您的 IP 位址，並作為獨立服務提供方，按其自身的隱私權政策處理上述資訊：
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a>：資料儲存於中華人民共和國</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a>：位於美國</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a>：位於美國；將 ChatGPT、Gemini、Qwen 與 GLM 的請求轉交 OpenAI、Google 或執行該模型的公司</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a>：資料可能儲存於您所在國家/地區以外</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a>：資料儲存於中華人民共和國</li>
          </ul>
          <p>
            POSI 不儲存上述任何對話；重新載入或離開網站後，對話即消失。請勿輸入機密或個人資訊。
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. 法律依據</h2>
          <p>
            在適用 GDPR 的情況下，我們依據的是營運、保護和改進公開學術索引的正當利益（第 3.1、3.2、3.6 和 3.7 節），以及在您寫信給我們時按您的要求採取相應步驟（第 3.5 節）。在您裝置上的儲存（第 3.3 節）僅限於您所使用功能絕對必要的範圍。個人資料僅為上述目的收集，不作其他用途。
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. 保留期限</h2>
          <ul>
            <li>造訪統計：由 Cloudflare 按其保留規則以彙總形式儲存一段有限時間。</li>
            <li>連線與安全資料：Cloudflare 僅在傳送與保護服務所需的期限內保留。</li>
            <li>電子郵件：在您的請求處理期間保留；此後僅在其記錄編輯決定時保留。</li>
            <li>瀏覽器儲存空間：由您控制，清除瀏覽器資料即可刪除。</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. 資料接收方</h2>
          <p>
            Cloudflare, Inc. 依據其資料處理條款，作為我們的服務供應商提供託管、安全與造訪統計服務。我們的電子郵件服務商儲存您傳送給我們的郵件。除此之外，我們僅在法律要求時披露個人資料。第 3.4 節所列的登記機構作為獨立服務提供方，直接接收來自您瀏覽器的請求；如您使用 AI 檢索助手，您所選擇的服務（第 3.7 節）亦然。
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. 跨境傳輸</h2>
          <p>
            Cloudflare 營運全球網路，因此資料可能在香港以外及您所在國家/地區以外處理。在適用 GDPR 的情況下，此類傳輸依據 Cloudflare 在歐盟–美國資料隱私框架下的認證，或歐盟委員會的標準合約條款。
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. 您的權利</h2>
          <p>
            您可以詢問我們是否持有您的個人資料，要求取得副本，並要求我們更正。在適用 GDPR 的情況下，您還可以要求我們刪除或限制處理您的資料，反對基於我們正當利益的處理，並以可攜帶的形式取得您提供給我們的資料。請寫信至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>；我們會在香港條例規定的 40 日內答覆，在 GDPR 要求一個月內答覆的情況下則更早答覆。由於 POSI 不識別訪客身分，除您透過電子郵件傳送給我們的內容外，我們通常不持有關於您的任何資料。
          </p>
          <p>
            您也可以向香港個人資料私隱專員公署，或向您居住或工作所在地的資料保護機構投訴。
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. 安全</h2>
          <p>
            POSI 是僅透過 HTTPS 提供服務的靜態網站，並設有內容安全策略，限制頁面可以連線的外部服務。網站沒有可被攻破的使用者資料庫。
          </p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. 兒童</h2>
          <p>
            POSI 是面向成年人的研究工具，並非針對兒童。我們不會在知情的情況下收集兒童的個人資料。
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. 政策變更</h2>
          <p>
            任何變更都會在本頁公布，並更新頁首日期。影響您資料使用方式的變更也會在<Link href={L('/announcements/')}>新聞動態</Link>中公告。
          </p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. 聯絡方式</h2>
          <p>
            Panorama Scholarly Group Ltd.，香港特別行政區 &middot;{' '}
            <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
          </p>
        </section>
      </div>
    </div>
  )
}
