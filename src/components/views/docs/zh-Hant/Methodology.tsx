import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { RANKING_SNAPSHOT, RANKING_VERSION, PNCI_VERSION, ZONES_EDITION_VERSION, EVALUATION_EDITION_VERSION, getRankings } from '@/lib/rankings'
import { AJR_RATING_SCALE, PQF_STATUS_BANDS, RANKING_THRESHOLDS, ajrRatingRange } from '@/lib/evaluation/rules'
import { localizedHref } from '@/i18n/alternates'
import { formatMonth } from '@/i18n/format'

export const meta = {
  title: '評價方法',
  description: 'POSI 期刊評價體系：PQF 核心合集准入資格、AJR 生命週期評級、PCI、PNCI 與 PCS 引文指標，以及基於 PNCI 的引文排名、引文分區與 POSI Zone。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const CONTENTS_ZH_HANT: [string, string][] = [
  ['architecture', 'POSI 評價體系'],
  ['pqf', '核心合集准入資格：PQF'],
  ['ajr', '期刊生命週期評價：AJR'],
  ['indicators', '引文指標'],
  ['ranking', '引文排名方法'],
  ['percentiles', '引文百分位'],
  ['quartiles', '引文分區'],
  ['zones', 'POSI Zone'],
  ['minimum', '最低資料要求'],
  ['ties', '並列'],
  ['provisional', '暫定排名'],
  ['subjects', '類別歸屬'],
  ['snapshots', '排名快照'],
  ['versions', '版本管理'],
  ['limitations', '侷限性'],
]

const STATUS_ZH_HANT: Record<string, string> = { eligible: '符合條件', review_required: '需複核', insufficient_evidence: '證據不足', not_eligible: '不符合條件' }

const ZONE_SHARE_ZH_HANT: Record<number, string> = { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '後 50%' }

const ZONE_METHOD_ZH_HANT: Record<number, string> = { 1: '前 5%', 2: '自頂部起第 5 至第 20 百分位', 3: '自頂部起第 20 至第 50 百分位', 4: '後 50%' }

export function Page() {
  const { year } = getRankings()
  const t = RANKING_THRESHOLDS
  return (
    <div>
      <PageHeader locale="zh-Hant" title="評價方法" crumbs={[{ label: 'POSI', href: L('/') }, { label: '關於', href: L('/about/') }, { label: '評價方法' }]}>
        <p className="max-w-[70ch]">
          POSI 如何評價期刊：核心合集准入資格、生命週期評級、引文指標，以及學科層面的引文排名及其分區與 Zone。公式、門檻值與版本均在本頁公布；期刊頁面只顯示結果。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS_ZH_HANT} locale="zh-Hant" />

      <div className="doc">
        <section aria-labelledby="architecture">
          <h2 id="architecture">1. POSI 評價體系</h2>
          <p>
            POSI 從五個相互獨立的層面評價期刊（<code>{EVALUATION_EDITION_VERSION}</code>）。每一層只回答一個問題，並使用各自的術語；任何一層都不為另一層提供輸入，也不改變另一層的標籤。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>層面</th><th>問題</th><th>發布形式</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">PQF</td><td className="text-[15px]">期刊能否進入或繼續保留在核心合集中？</td><td className="text-[15px]">0–100 分的得分及准入資格狀態</td></tr>
                <tr><td className="font-medium whitespace-nowrap">AJR</td><td className="text-[15px]">期刊的生命週期與出版發展狀況如何？</td><td className="text-[15px]">0–100 分的 AJR 得分及 A+ 至 D 的 AJR 評級</td></tr>
                <tr><td className="font-medium whitespace-nowrap">PCI、PNCI、PCS</td><td className="text-[15px]">引文證據顯示了什麼？</td><td className="text-[15px]">引文指標</td></tr>
                <tr><td className="font-medium whitespace-nowrap">引文排名</td><td className="text-[15px]">期刊在其 PSC 類別中排名如何？</td><td className="text-[15px]">依據 PNCI 得出的引文排名、引文百分位、引文分區 C-Q1 至 C-Q4</td></tr>
                <tr><td className="font-medium whitespace-nowrap">POSI Zone</td><td className="text-[15px]">POSI 對同一排名的精選分組</td><td className="text-[15px]">依據同一百分位劃分的 Zone 1 至 Zone 4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            PQF 不是排名。AJR 不是分區。PCS 不決定任何排名。PNCI 是官方學科排名所用的指標；引文分區是對其百分位按每 25 個百分點所作的標準分組，POSI Zone 則是對同一百分位的精選分組。Q1–Q4 僅用於引文分區，顯示為 C-Q1 至 C-Q4。
          </p>
        </section>

        <section aria-labelledby="pqf">
          <h2 id="pqf">2. 核心合集准入資格：PQF</h2>
          <p>
            POSI 品質框架按六個因子評分，滿分 100 分（透明度、後設資料品質、編輯治理、技術可發現性、引文可見度、研究誠信；詳見 <Link href={L('/pqf/')}>PQF 頁面</Link>與<Link href={L('/editorial-policy/#certification')}>編輯政策</Link>）。其結果為一項准入資格狀態：
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>PQF 得分</th><th>狀態</th></tr></thead>
              <tbody>
                {PQF_STATUS_BANDS.map(([s, min], i) => (
                  <tr key={s}><td className="font-mono text-[14px] whitespace-nowrap">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{STATUS_ZH_HANT[s]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p><strong>PQF 是資格與品質框架評估，並非引文排名指標，不決定引文分區或 POSI Zone。</strong>PQF 可用作篩選條件（例如 PQF ≥ 70），但從不作為期刊的排序依據。</p>
        </section>

        <section aria-labelledby="ajr">
          <h2 id="ajr">3. 期刊生命週期評價：AJR</h2>
          <p>
            AJR 按生命週期階段評價期刊，階段以首次出版以來的月數計算。AJR 僅對核心合集期刊發布，其他期刊不顯示 AJR。
          </p>
          <ul>
            <li><strong>觀察期</strong>，0–11 個月：時間過短，不予評級，無得分。</li>
            <li><strong>AJR-E</strong>（早期期刊評級），12–59 個月。</li>
            <li><strong>AJR-M</strong>（成熟期刊評級），60 個月及以上。</li>
          </ul>
          <p>每個模型給出 0 至 100 分的 AJR 得分及一項 AJR 評級：</p>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>AJR 得分</th><th>AJR 評級</th></tr></thead>
              <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            <strong>AJR 評級是依據期刊生命週期給出的絕對評級，並非引文分區，不應解讀為學科內的相對排名。</strong>評級僅由得分換算得出。此前的 E-Q 與 M-Q 分區已撤回，從不換算為評級。詳見 <Link href={L('/ratings/')}>AJR 評級</Link>。
          </p>
        </section>

        <section aria-labelledby="indicators">
          <h2 id="indicators">4. 引文指標</h2>
          <h3 id="pci">PCI：POSI 引文影響力</h3>
          <p>
            來源引文表現指標：期刊在兩年出版視窗內可引文獻的篇均被引次數，資料來自 OpenAlex（<code>PCI-1.0</code>）。PCI 未按領域標準化，不作跨領域比較。PCI 是核心合集指標：僅對核心合集期刊報告，收錄期刊沒有 PCI。
          </p>
          <h3 id="pnci">PNCI：POSI 標準化引文指標</h3>
          <p>主要排名指標。每篇合格文獻的被引次數除以同類文獻的期望被引次數：</p>
          <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
          <ul>
            <li><em>C<sub>i</sub></em>：文獻 <em>i</em> 的被引次數；<em>n</em>：期刊的合格文獻數。</li>
            <li><em>E</em>：同一 PSC 領域、同一出版年份、同一文獻類型全部合格文獻的平均被引次數。該組少於 50 篇時，改用領域與出版年份。</li>
            <li>1.00 為對照組的平均水準；高於 1 表示高於平均，低於 1 表示低於平均。</li>
            <li>文獻範圍：指標年份之前四個完整年度的可引文獻，採用 Crossref 被引次數（<code>{PNCI_VERSION}</code>）。</li>
          </ul>
          <h3 id="pcs">PCS：POSI 引文得分</h3>
          <p>
            一項獨立的補充性引文指標：期刊在指標年份之前四個完整年度內（{year} 年為 {year - 4} 至 {year - 1} 年）可引文獻的 Crossref 平均被引次數，<code>PCS-1.0</code>。在 Crossref 中沒有文獻的期刊（其 DOI 在 DataCite 註冊，例如託管於 Zenodo 的期刊）改用 DataCite 的記錄與被引次數計算，其 PCS 註明該來源，不宜與基於 Crossref 的 PCS 直接比較。部分文章在 Crossref、部分在 DataCite 註冊的期刊，兩部分合併計算，每篇文章只計一次。<strong>PCS 是補充性引文指標，不決定 POSI 官方引文排名、引文百分位、引文分區或 POSI Zone。</strong>
          </p>
          <p>
            PCI、PNCI 與 PCS 並列展示，從不取平均。總被引次數僅用於描述，從不決定排名。各指標的詳細說明見<Link href={L('/pci/')}>引文指標</Link>頁面。
          </p>
        </section>

        <section aria-labelledby="ranking">
          <h2 id="ranking">5. 引文排名方法</h2>
          <p><strong>引文分區與 POSI Zone 依據期刊在合格 PSC 類別內的 PNCI 百分位劃定。</strong></p>
          <ol>
            <li>參與排名的群組為同一 PSC 類別中滿足最低資料要求（§ 9）的期刊。各類別從不合併計算。</li>
            <li>期刊按未經舍入的 PNCI 值由高到低排序。</li>
            <li>引文排名即期刊在該排序中的位置；並列期刊名次相同（§ 10）。</li>
          </ol>
        </section>

        <section aria-labelledby="percentiles">
          <h2 id="percentiles">6. 引文百分位</h2>
          <p>在規模為 <em>N</em> 的群組中，一組並列期刊佔據第 <em>r</em><sub>start</sub> 至第 <em>r</em><sub>end</sub> 位時：</p>
          <p className="formula">r<sub>mid</sub> = (r<sub>start</sub> + r<sub>end</sub>) / 2 &nbsp;&nbsp; percentile = 100 × (N − r<sub>mid</sub> + 0.5) / N</p>
          <p>百分位以完整精度儲存，限定在 0–100 之間，顯示時保留一位小數。</p>
        </section>

        <section aria-labelledby="quartiles">
          <h2 id="quartiles">7. 引文分區</h2>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>百分位</th><th>引文分區</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ 75</td><td>C-Q1</td></tr>
                <tr><td className="font-mono text-[14px]">50 至 &lt; 75</td><td>C-Q2</td></tr>
                <tr><td className="font-mono text-[14px]">25 至 &lt; 50</td><td>C-Q3</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; 25</td><td>C-Q4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            C 代表 Citation（引文），以免 POSI 分區與其他機構的分區混淆。分區依百分位而定，因此並不總是恰好佔類別的 25%。
          </p>
        </section>

        <section aria-labelledby="zones">
          <h2 id="zones">8. POSI Zone</h2>
          <p>POSI Zone（POSI 分區）解讀的是同一百分位，從排名頂部起算：</p>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <thead><tr><th>百分位</th><th>Zone</th><th>在排名中的位置</th></tr></thead>
              <tbody>
                {([[1, '≥ 95'], [2, '80 至 < 95'], [3, '50 至 < 80'], [4, '< 50']] as const).map(([z, p]) => (
                  <tr key={z}><td className="font-mono text-[14px]">{p}</td><td className="font-medium">Zone {z} · {ZONE_SHARE_ZH_HANT[z]}</td><td className="text-[15px]">{ZONE_METHOD_ZH_HANT[z]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Zone 獨立於分區：C-Q1 期刊可能位於 Zone 1、2 或 3。正式 Zone 要求類別中至少有 {t.categoryOfficialZone} 本已排名期刊（§ 9）。規則版本 <code>{ZONES_EDITION_VERSION}</code>；此前基於 PCS 的試行版本（<code>POSI-ZONES-1.0</code>）已撤回。
          </p>
        </section>

        <section aria-labelledby="minimum">
          <h2 id="minimum">9. 最低資料要求</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>要求</th><th>正式</th><th>否則</th></tr></thead>
              <tbody>
                <tr><td>合格可引文獻</td><td className="text-[15px]">{t.officialItems} 篇及以上，來自至少 {t.officialPublicationYears} 個出版年份</td><td className="text-[15px]">{t.provisionalItems}–{t.officialItems - 1} 篇或僅有一個年份：暫定。少於 {t.provisionalItems} 篇：資料不足（創刊不滿 12 個月的期刊處於觀察期）</td></tr>
                <tr><td>引文覆蓋率</td><td className="text-[15px]">至少 {t.minCoverage * 100}% 的合格文獻已取得引文資料</td><td className="text-[15px]">引文覆蓋不完整：不參與排名</td></tr>
                <tr><td>PSC 類別</td><td className="text-[15px]">高信心度或經編輯確認，且非多學科</td><td className="text-[15px]">顯示 PNCI，不參與排名</td></tr>
              </tbody>
            </table>
          </div>
          <p>類別發布的內容取決於其已排名期刊數 <em>N</em>：</p>
          <div className="ledger-scroll max-w-[620px]">
            <table className="ledger">
              <thead><tr><th>N</th><th>排名、百分位、引文分區</th><th>POSI Zone</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ {t.categoryOfficialZone}</td><td>有</td><td>正式</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryProvisionalZone}–{t.categoryOfficialZone - 1}</td><td>有</td><td>暫定</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryQuartile}–{t.categoryProvisionalZone - 1}</td><td>有</td><td>無</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; {t.categoryQuartile}</td><td>無（僅 PNCI）：類別規模不足</td><td>無</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            期刊的創刊時間不決定其引文排名：新創辦的期刊一旦滿足上述要求即參與排名，其生命週期階段會一併顯示。
          </p>
        </section>

        <section aria-labelledby="ties">
          <h2 id="ties">10. 並列</h2>
          <p>
            PNCI 相同的期刊名次相同（1、2、2、4），取相同的中位名次百分位，因此分區與 Zone 也相同。並列從不依據刊名、ISSN、日期或記錄 ID 區分先後。
          </p>
        </section>

        <section aria-labelledby="provisional">
          <h2 id="provisional">11. 暫定排名</h2>
          <p>
            暫定排名（{t.provisionalItems}–{t.officialItems - 1} 篇合格文獻，或文獻僅來自一個出版年份）的名次、百分位與分區均標註為「暫定」（例如暫定 C-Q2），且不劃定 Zone。暫定期刊在類別中保留其位置，因此正式期刊的百分位不受暫定期刊是否顯示的影響。
          </p>
        </section>

        <section aria-labelledby="subjects">
          <h2 id="subjects">12. 類別歸屬</h2>
          <p>
            每本期刊被歸入 <Link href={L('/subjects/')}>POSI 學科分類</Link>（PSC）中的一個主類別：PSC 共有六大領域、42 個類別，依據期刊的 OpenAlex 主題，透過固定的對照表計算得出。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>歸屬</th><th>規則</th><th>參與排名</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">高信心度</td><td className="text-[15px]">首位類別至少佔期刊主題權重的 35%，且至少為次位類別的 1.5 倍，期刊至少有 50 篇作品。</td><td>是</td></tr>
                <tr><td className="font-medium whitespace-nowrap">暫定</td><td className="text-[15px]">有類別居首，但作品少於 50 篇，或領先幅度不明顯。</td><td>否</td></tr>
                <tr><td className="font-medium whitespace-nowrap">多學科</td><td className="text-[15px]">沒有任何類別或領域佔主導。</td><td>否</td></tr>
                <tr><td className="font-medium whitespace-nowrap">未分類</td><td className="text-[15px]">沒有主題資料。</td><td>否</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            經編輯確認的主類別優先。確認只記錄分類是否正確，從不將期刊移至能使其分區更好的類別。
          </p>
        </section>

        <section aria-labelledby="snapshots">
          <h2 id="snapshots">13. 排名快照</h2>
          <p>
            期刊索引由 Crossref 與 OpenAlex 資料按 ISSN 合併建置，每日更新。引文資料按週期採集；每個週期為所有收錄期刊計算 PCS 與 PNCI，併發布一期註明快照日期的引文排名。每個名次都註明生成它的快照與模型；已發布的版次從不原地重新計算。
            {RANKING_SNAPSHOT ? <>目前快照：{formatMonth('zh-Hant', RANKING_SNAPSHOT)}（{RANKING_SNAPSHOT}）。</> : <>首期 PNCI-1.0 版次尚未發布。</>}
          </p>
        </section>

        <section aria-labelledby="versions">
          <h2 id="versions">14. 版本管理</h2>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <tbody>
                {[
                  ['評價體系', EVALUATION_EDITION_VERSION],
                  ['引文排名', RANKING_VERSION],
                  ['PNCI', PNCI_VERSION],
                  ['POSI Zone', ZONES_EDITION_VERSION],
                  ['AJR', '自 2026 年 10 月重新評級起為 AJR-E-1.2、AJR-M-1.2 與證據覆蓋規則 EC-1.1（此前評級：AJR-E-1.1；此前未發布過 AJR-M 評級），評級標尺 AJR-RATING-1.0'],
                  ['PQF', 'PQF v1.0'],
                  ['PCI、PCS', 'PCI-1.0, PCS-1.0'],
                  ['學科對照表', 'PSC-CROSSWALK-0.3'],
                ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="font-mono text-[14px]">{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p>
            任何公式或門檻值的變更都構成新版本，並在<Link href={L('/announcements/')}>新聞動態</Link>中公布。已停用：基於 PCS 的分區（PCS-Q）、生命週期分區（E-Q、M-Q）以及基於 PCI 的 Citation Q。來源與核驗詳見<Link href={L('/docs/provenance/')}>資料溯源</Link>。
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2 id="limitations">15. 侷限性</h2>
          <ul>
            <li>引文指標衡量的是引文表現，並不涵蓋學術品質的所有維度。</li>
            <li>各領域的引用習慣不同。</li>
            <li>PNCI 能夠減小但無法消除所有學科差異與資料庫覆蓋差異。</li>
            <li>新創辦或規模較小的期刊，其估計值可能不穩定，因此 POSI 設有最低樣本量、覆蓋率與類別規模要求。</li>
            <li>排名描述的是期刊在某一快照中的情況，不評價單篇文章或研究人員；詳見<Link href={L('/responsible-use/')}>負責任使用</Link>。</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
