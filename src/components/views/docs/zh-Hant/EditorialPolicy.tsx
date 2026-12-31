import Link from 'next/link'
import { PQF_STATUS_BANDS, type PqfStatus } from '@/lib/evaluation/rules'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF } from '../shared/EditorialPolicy'

export const meta = {
  title: '編輯政策',
  description: '期刊如何被 POSI 收錄、核心合集如何認證，以及收錄範圍如何複核、調整與申訴。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const PQF_ZH_HANT: Record<string, { name: string; body: string }> = {
  JTF: { name: '期刊透明度', body: '公開的治理結構、編輯政策、作者收費與審稿人指南。' },
  MQF: { name: '後設資料品質', body: '向 Crossref 存繳的文章級識別碼、摘要、關鍵詞與參考文獻清單。' },
  EGF: { name: '編輯治理', body: '可核實的編委會、編委的地域多樣性，以及審稿人的獨立性。' },
  TDF: { name: '技術可發現性', body: '機器可讀的文章後設資料、有效的 DOI 連結與可訪問的期刊頁面。' },
  CVF: { name: '引文可見度', body: '在 Crossref、OpenAlex 與 OpenCitations 中可見的引文資料，以及開放的參考文獻清單。' },
  RIF: { name: '研究誠信', body: '關於撤稿、相似度檢測、資料可用性、倫理與作者署名的政策。' },
}

const STATUS_ZH_HANT: Record<PqfStatus, string> = { eligible: '符合條件', review_required: '需複核', insufficient_evidence: '證據不足', not_eligible: '不符合條件' }

const OUTCOME_RESULT_ZH_HANT: Record<PqfStatus, string> = {
  eligible: '納入核心合集。',
  review_required: '由編輯團隊複核後作出決定。',
  insufficient_evidence: '不予納入。期刊公布所缺證據後可重新申請。',
  not_eligible: '不予納入。',
}

const OUTCOMES_ZH_HANT = PQF_STATUS_BANDS.map(([status, min], i) => [
  STATUS_ZH_HANT[status],
  i === 0 ? `${min.toFixed(2)} 及以上` : min === 0 ? `低於 ${PQF_STATUS_BANDS[i - 1][1]}` : `${min.toFixed(2)}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`,
  OUTCOME_RESULT_ZH_HANT[status],
])

const STATES_ZH_HANT = [
  ['持續複核', '每本核心合集期刊至少每年按相同標準複核一次；如有疑慮提出，則提前複核。'],
  ['警示', '存在具體且尚未解決的問題，例如政策頁面被刪除，或編委會已無法核實。問題會顯示在期刊記錄中，同時 POSI 請出版商作出回應。'],
  ['暫停', '警示未能及時解決，或發現引文誠信問題。受影響的指標暫不發布，並註明原因。記錄仍保持可見。'],
  ['撤出', '應出版商要求撤出，原因不限。不視為誠信問題。'],
  ['停刊', '期刊已停止出版。記錄保留其最後出版日期。'],
  ['除名', '暫停問題未解決，或經確認存在嚴重誠信違規，期刊將被永久移出核心合集。記錄註明原因。'],
  ['恢復', '被暫停或除名的期刊在問題解決後，可按新申請的同一評估程序重新納入。'],
]

const CONTENTS_ZH_HANT: [string, string][] = [
  ['tiers', '兩級收錄'],
  ['certification', '核心合集認證'],
  ['evidence', '證據標準'],
  ['review', '持續複核與收錄範圍調整'],
  ['principles', '原則'],
  ['appeals', '更正與申訴'],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="編輯政策" crumbs={[{ label: 'POSI', href: L('/') }, { label: '關於', href: L('/about/') }, { label: '編輯政策' }]}>
        <p className="max-w-[68ch]">
          期刊如何進入 POSI、核心合集如何認證，以及收錄範圍如何複核與調整。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS_ZH_HANT} locale="zh-Hant" />

      <div className="doc">
        <section aria-labelledby="tiers">
          <h2 id="tiers">1. 兩級收錄</h2>
          <h3>收錄（Indexed）</h3>
          <p>
            凡在 Crossref 註冊或由 OpenAlex 描述、且擁有 ISSN 的學術期刊均被收錄。收錄期刊出現在<Link href={L('/journals/')}>期刊目錄</Link>中，擁有概況頁面，有資格參與<Link href={L('/rankings/')}>排名</Link>，其文獻也有資格獲得<Link href={L('/certificate/')}>收錄證書</Link>。沒有 ISSN 的期刊不予收錄；記錄僅依據 ISSN 匹配，從不依據刊名。
          </p>
          <h3>核心合集（Core Collection）</h3>
          <p>
            <Link href={L('/core-collection/')}>核心合集</Link>由申請認證並通過 POSI 品質框架（PQF）編輯評估的期刊組成，僅接受申請入選。核心合集期刊在 POSI 全站及證書上均有標註。
          </p>
        </section>

        <section aria-labelledby="certification">
          <h2 id="certification">2. 核心合集認證</h2>
          <p>
            出版商透過<Link href={L('/certification/')}>認證申請表</Link>提出申請，期刊須已被收錄。POSI 僅評估公開可得的證據：期刊網站、其登記機構後設資料及其存繳的文章後設資料。決定將在十至二十個工作日內作出。
          </p>
          <h3>評估標準</h3>
          <p>
            PQF 按六個因子評分，滿分 100 分。每個因子下的每項標準判定為滿足或不滿足，按滿足標準的比例給分。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>因子</th><th>評估內容</th><th className="num">分值</th></tr></thead>
              <tbody>
                {PQF.map(f => (
                  <tr key={f.code}>
                    <td className="whitespace-nowrap"><span className="font-mono text-[14px] mr-2" style={{ color: 'var(--muted)' }}>{f.code}</span>{PQF_ZH_HANT[f.code].name}</td>
                    <td className="text-[15px]">{PQF_ZH_HANT[f.code].body}</td>
                    <td className="num">{f.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>評估結果</h3>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>狀態</th><th>PQF 得分</th><th>結果</th></tr></thead>
              <tbody>
                {OUTCOMES_ZH_HANT.map(([s, r, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium">{s}</td><td className="whitespace-nowrap font-mono text-[14px]">{r}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            PQF 是資格與品質框架評估，並非引文排名指標，不決定引文分區或 POSI Zone。PQF 僅決定准入：它從不用於期刊排名，舊版 PQF 記錄中保留的字母等級也不予發布。引文排名依據 PNCI 計算，詳見<Link href={L('/methodology/#ranking')}>評價方法</Link>。
          </p>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence">3. 證據標準</h2>
          <ul>
            <li>識別碼（ISSN、ISSN-L、DOI 前綴、OpenAlex ID）須先與簽發登記機構核對，記錄方可標記為已核驗。</li>
            <li>登記機構後設資料連同其來源登記機構一併記錄。</li>
            <li>期刊自身的陳述（例如同儕審查模式或出版頻率）記錄為「自行聲明」，而非觀察結果。</li>
            <li>計算值標註生成該值的評價方法版本。</li>
          </ul>
          <p>
            各狀態的賦予方式詳見<Link href={L('/docs/provenance/')}>資料溯源與核驗</Link>。
          </p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review">4. 持續複核與收錄範圍調整</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <tbody>
                {STATES_ZH_HANT.map(([s, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium align-top">{s}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>收錄範圍的調整在<Link href={L('/announcements/')}>新聞動態</Link>中公布。</p>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles">5. 原則</h2>
          <ul>
            <li>期刊的取用模式及其是否被其他資料庫收錄，本身從不構成收錄、警示或移除的理由。</li>
            <li>每項警示、暫停或除名都註明所依據的證據。</li>
            <li>記錄從不被悄然刪除，記錄的歷史始終公開。</li>
            <li>任何得分、排名或分區從不由人工設定或更改。</li>
            <li>Panorama Scholarly Group 出版的期刊按相同標準評估。詳見<Link href={L('/coi/')}>利益衝突聲明</Link>。</li>
          </ul>
        </section>

        <section aria-labelledby="appeals">
          <h2 id="appeals">6. 更正與申訴</h2>
          <p>
            出版商可傳送郵件至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> 並附上佐證資料，申請更正記錄，或對認證決定、警示、暫停或除名提出申訴。申訴將對照已公布的標準重新查核。在獨立複核人獲任命之前，申訴由 POSI 自行裁定，並在答覆中說明。複核期間記錄上會顯示申訴狀態。
          </p>
        </section>
      </div>
    </div>
  )
}
