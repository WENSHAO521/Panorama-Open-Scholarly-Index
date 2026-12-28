import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { formatMonth } from '@/i18n/format'
import { PQF_STATUS, ZONE_SHARE } from '@/i18n/pages/ja/terms'
import { AJR_RATING_SCALE, PQF_STATUS_BANDS, RANKING_THRESHOLDS, ajrRatingRange } from '@/lib/evaluation/rules'
import { RANKING_SNAPSHOT, RANKING_VERSION, PNCI_VERSION, ZONES_EDITION_VERSION, EVALUATION_EDITION_VERSION, getRankings } from '@/lib/rankings'

export const meta = {
  title: '評価方法',
  description: 'POSI 学術誌評価体系：PQF によるコアコレクションの収録資格、AJR ライフサイクル評価、引用指標 PCI、PNCI および PCS、ならびに引用四分位と POSI Zone を伴う PNCI に基づく引用ランキング。',
}

const L = (p: string) => localizedHref('ja', p)

const CONTENTS: [string, string][] = [
  ['architecture', 'POSI 評価体系'],
  ['pqf', 'コアコレクションの収録資格 — PQF'],
  ['ajr', '学術誌ライフサイクル評価 — AJR'],
  ['indicators', '引用指標'],
  ['ranking', '引用ランキングの方法'],
  ['percentiles', '引用パーセンタイル'],
  ['quartiles', '引用四分位'],
  ['zones', 'POSI Zone'],
  ['minimum', '最低データ要件'],
  ['ties', '同順位'],
  ['provisional', '暫定順位'],
  ['subjects', '分野の割り当て'],
  ['snapshots', 'ランキングのスナップショット'],
  ['versions', 'バージョン管理'],
  ['limitations', '限界'],
]

const ZONE_METHOD: Record<number, string> = { 1: '上位 5%', 2: '上位 5～20 パーセンタイル', 3: '上位 20～50 パーセンタイル', 4: '下位 50%' }

export function Page() {
  const { year } = getRankings()
  const t = RANKING_THRESHOLDS
  return (
    <div>
      <PageHeader locale="ja" title="評価方法" crumbs={[{ label: 'POSI', href: L('/') }, { label: '概要', href: L('/about/') }, { label: '評価方法' }]}>
        <p className="max-w-[68ch]">
          POSI による学術誌の評価方法、すなわちコアコレクションの収録資格、ライフサイクル評価、引用指標、および四分位と Zone を伴う主題別の引用ランキングを説明します。計算式、閾値およびバージョンは本ページで公開し、学術誌のページには結果のみを表示します。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ja" />

      <div className="doc">
        <section aria-labelledby="architecture">
          <h2 id="architecture">1. POSI 評価体系</h2>
          <p>
            POSI は学術誌を 5 つの独立した層で評価します（<code>{EVALUATION_EDITION_VERSION}</code>）。各層は 1 つの問いに答え、固有の用語を用います。ある層の結果が他の層に入力されたり、別の名称で示されたりすることはありません。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>層</th><th>問い</th><th>公開する内容</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">PQF</td><td className="text-[15px]">学術誌はコアコレクションに収録、または継続して収録できるか</td><td className="text-[15px]">スコア 0～100 と資格のステータス</td></tr>
                <tr><td className="font-medium whitespace-nowrap">AJR</td><td className="text-[15px]">学術誌のライフサイクルと出版の発展度はどの水準か</td><td className="text-[15px]">AJR スコア 0～100 と AJR 評価 A+～D</td></tr>
                <tr><td className="font-medium whitespace-nowrap">PCI、PNCI、PCS</td><td className="text-[15px]">引用データは何を示しているか</td><td className="text-[15px]">引用指標</td></tr>
                <tr><td className="font-medium whitespace-nowrap">引用ランキング</td><td className="text-[15px]">学術誌は PSC 分野内で何位か</td><td className="text-[15px]">PNCI に基づく引用順位、引用パーセンタイルおよび引用四分位 C-Q1～C-Q4</td></tr>
                <tr><td className="font-medium whitespace-nowrap">POSI Zone</td><td className="text-[15px]">同じランキングを POSI が選抜的に区分したもの</td><td className="text-[15px]">同じパーセンタイルに基づく Zone 1～Zone 4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            PQF はランキングではありません。AJR は四分位ではありません。PCS はいかなる順位も決定しません。PNCI は公式の主題別ランキングに用いる指標です。引用四分位はそのパーセンタイルを 25 ポイントごとに分けた標準的な区分であり、POSI Zone は同じパーセンタイルを選抜的に区分したものです。Q1～Q4 は引用四分位にのみ用い、C-Q1～C-Q4 と表記します。
          </p>
        </section>

        <section aria-labelledby="pqf">
          <h2 id="pqf">2. コアコレクションの収録資格 — PQF</h2>
          <p>
            POSI Quality Framework は、6 つの要素（透明性、メタデータの品質、編集ガバナンス、技術的な発見可能性、引用の可視性、研究公正）を 100 点満点で採点します（<Link href={L('/pqf/')}>PQF のページ</Link>および<Link href={L('/editorial-policy/#certification')}>編集方針</Link>を参照）。結果は収録資格のステータスとして示します。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>PQF スコア</th><th>ステータス</th></tr></thead>
              <tbody>
                {PQF_STATUS_BANDS.map(([s, min], i) => (
                  <tr key={s}><td className="font-mono text-[14px] whitespace-nowrap">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <strong>PQF は資格と品質の枠組みに関する評価です。引用ランキングの指標ではなく、引用四分位や POSI Zone を決定しません。</strong>PQF は絞り込み条件（例：PQF ≥ 70）として使用できますが、学術誌の並べ替えに用いることはありません。
          </p>
        </section>

        <section aria-labelledby="ajr">
          <h2 id="ajr">3. 学術誌ライフサイクル評価 — AJR</h2>
          <p>AJR は、創刊からの月数で定まるライフサイクル段階に応じて学術誌を評価します。コア収録誌についてのみ公開し、その他の学術誌には AJR を表示しません。</p>
          <ul>
            <li><strong>観察期間</strong>、0～11 か月：評価には早く、スコアはありません。</li>
            <li><strong>AJR-E</strong>（初期段階学術誌評価）、12～59 か月。</li>
            <li><strong>AJR-M</strong>（成熟段階学術誌評価）、60 か月以上。</li>
          </ul>
          <p>各モデルは、0～100 の AJR スコアと AJR 評価を示します。</p>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>AJR スコア</th><th>AJR 評価</th></tr></thead>
              <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            <strong>AJR 評価は絶対的なライフサイクル評価です。引用四分位ではなく、主題分野内の相対的な順位として解釈すべきではありません。</strong>評価はスコアのみから決まります。以前の E-Q および M-Q 四分位は取り下げており、評価に換算することはありません。<Link href={L('/ratings/')}>AJR 評価</Link>をご覧ください。
          </p>
        </section>

        <section aria-labelledby="indicators">
          <h2 id="indicators">4. 引用指標</h2>
          <h3 id="pci">PCI — POSI Citation Impact</h3>
          <p>
            掲載誌の引用実績を示す指標です。2 年間の出版期間における学術誌の引用対象文献について、1 件当たりの被引用数を OpenAlex から算出します（<code>PCI-1.0</code>）。PCI は分野による正規化を行わないため、分野間の比較には用いません。PCI はコアコレクションの指標であり、コア収録誌についてのみ示します。その他の収録誌に PCI はありません。
          </p>
          <h3 id="pnci">PNCI — POSI Normalized Citation Indicator</h3>
          <p>順位付けに用いる主要な指標です。適格文献ごとに、被引用数を同種の文献の期待被引用数で割ります。</p>
          <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
          <ul>
            <li><em>C<sub>i</sub></em>：文献 <em>i</em> の被引用数。<em>n</em>：学術誌の適格文献数。</li>
            <li><em>E</em>：同じ PSC 分野、出版年および文献種別のすべての適格文献の平均被引用数。該当する文献が 50 件未満の場合は、分野と出版年のみを用います。</li>
            <li>1.00 が比較対象群の平均です。1 を超えれば平均を上回り、1 未満であれば下回ります。</li>
            <li>対象文献：指標の年に先立つ 4 つの暦年の引用対象文献とし、Crossref の被引用数を用います（<code>{PNCI_VERSION}</code>）。</li>
          </ul>
          <h3 id="pcs">PCS — POSI Citation Score</h3>
          <p>
            補足的な独立した引用指標です。指標の年に先立つ 4 つの暦年（{year} 年の場合は {year - 4}～{year - 1} 年）における学術誌の引用対象文献について、Crossref の平均被引用数を示します（<code>PCS-1.0</code>）。Crossref に著作物がない学術誌（Zenodo の学術誌など、DOI を DataCite に登録しているもの）については、DataCite のレコードと被引用数から算出します。その場合は PCS に出典を明記し、Crossref に基づく値と直接比較することはできません。論文の一部を Crossref、一部を DataCite に登録している学術誌では両方を合わせて算出し、各論文は一度だけ数えます。<strong>PCS は補足的な引用指標であり、POSI の公式な引用順位、引用パーセンタイル、引用四分位または POSI Zone を決定しません。</strong>
          </p>
          <p>PCI、PNCI および PCS は並べて表示し、平均することはありません。総被引用数は記述的な情報であり、順位を決定することはありません。各指標の詳細は<Link href={L('/pci/')}>引用指標</Link>のページをご覧ください。</p>
        </section>

        <section aria-labelledby="ranking">
          <h2 id="ranking">5. 引用ランキングの方法</h2>
          <p><strong>引用四分位と POSI Zone は、対象となる PSC 分野内の PNCI パーセンタイルに基づきます。</strong></p>
          <ol>
            <li>対象は、1 つの PSC 分野に属し、最低データ要件（§ 9）を満たす学術誌です。異なる分野を合算することはありません。</li>
            <li>学術誌を、丸める前の PNCI の値が高い順に並べます。</li>
            <li>引用順位はこの並びにおける位置です。同値の学術誌は同じ順位になります（§ 10）。</li>
          </ol>
        </section>

        <section aria-labelledby="percentiles">
          <h2 id="percentiles">6. 引用パーセンタイル</h2>
          <p><em>N</em> 誌からなる対象群で、同値の学術誌が <em>r</em><sub>start</sub> 位から <em>r</em><sub>end</sub> 位までを占める場合：</p>
          <p className="formula">r<sub>mid</sub> = (r<sub>start</sub> + r<sub>end</sub>) / 2 &nbsp;&nbsp; percentile = 100 × (N − r<sub>mid</sub> + 0.5) / N</p>
          <p>パーセンタイルは完全な精度で保存し、0～100 の範囲に収め、小数第 1 位まで表示します。</p>
        </section>

        <section aria-labelledby="quartiles">
          <h2 id="quartiles">7. 引用四分位</h2>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>パーセンタイル</th><th>引用四分位</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ 75</td><td>C-Q1</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 50, &lt; 75</td><td>C-Q2</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 25, &lt; 50</td><td>C-Q3</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; 25</td><td>C-Q4</td></tr>
              </tbody>
            </table>
          </div>
          <p>C は Citation（引用）を表し、他のサービスの四分位との混同を避けるためのものです。四分位はパーセンタイルに従うため、各四分位が分野のちょうど 25% になるとは限りません。</p>
        </section>

        <section aria-labelledby="zones">
          <h2 id="zones">8. POSI Zone</h2>
          <p>POSI Zone は、同じパーセンタイルをランキングの上位から数えて区分します。</p>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <thead><tr><th>パーセンタイル</th><th>Zone</th><th>ランキングに占める範囲</th></tr></thead>
              <tbody>
                {([[1, '≥ 95'], [2, '≥ 80, < 95'], [3, '≥ 50, < 80'], [4, '< 50']] as const).map(([z, p]) => (
                  <tr key={z}><td className="font-mono text-[14px]">{p}</td><td className="font-medium">Zone {z} · {ZONE_SHARE[z]}</td><td className="text-[15px]">{ZONE_METHOD[z]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Zone は四分位から独立しています。C-Q1 の学術誌は Zone 1、2、3 のいずれにもなり得ます。公式の Zone には、順位付き学術誌が {t.categoryOfficialZone} 誌以上の分野が必要です（§ 9）。適用規則は <code>{ZONES_EDITION_VERSION}</code> です。以前の PCS に基づく試行（<code>POSI-ZONES-1.0</code>）は取り下げました。
          </p>
        </section>

        <section aria-labelledby="minimum">
          <h2 id="minimum">9. 最低データ要件</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>要件</th><th>公式</th><th>満たさない場合</th></tr></thead>
              <tbody>
                <tr><td>適格な引用対象文献</td><td className="text-[15px]">{t.officialItems} 件以上、かつ {t.officialPublicationYears} 年以上の出版年にわたること</td><td className="text-[15px]">{t.provisionalItems}～{t.officialItems - 1} 件、または単一の出版年：暫定。{t.provisionalItems} 件未満：データ不足（創刊後 12 か月未満の学術誌は観察期間）</td></tr>
                <tr><td>引用データの網羅率</td><td className="text-[15px]">適格文献の {t.minCoverage * 100}% 以上について引用データを取得済み</td><td className="text-[15px]">引用データの網羅性不足：順位付けしない</td></tr>
                <tr><td>PSC 分野</td><td className="text-[15px]">信頼度が高いか編集者が確認済みで、学際ではないこと</td><td className="text-[15px]">PNCI を表示し、順位付けしない</td></tr>
              </tbody>
            </table>
          </div>
          <p>分野ごとに公開する内容は、順位付き学術誌の数 <em>N</em> によって決まります。</p>
          <div className="ledger-scroll max-w-[620px]">
            <table className="ledger">
              <thead><tr><th>N</th><th>順位、パーセンタイル、引用四分位</th><th>POSI Zone</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ {t.categoryOfficialZone}</td><td>あり</td><td>公式</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryProvisionalZone}–{t.categoryOfficialZone - 1}</td><td>あり</td><td>暫定</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryQuartile}–{t.categoryProvisionalZone - 1}</td><td>あり</td><td>なし</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; {t.categoryQuartile}</td><td>なし（PNCI のみ）：分野の規模不足</td><td>なし</td></tr>
              </tbody>
            </table>
          </div>
          <p>学術誌の刊行年数は引用ランキングを決定しません。新しい学術誌も、これらの要件を満たせば順位付けし、ライフサイクル段階をあわせて表示します。</p>
        </section>

        <section aria-labelledby="ties">
          <h2 id="ties">10. 同順位</h2>
          <p>PNCI が同じ学術誌は、同じ順位（1、2、2、4）および同じ中間順位パーセンタイルとなり、したがって四分位と Zone も同じになります。誌名、ISSN、日付またはレコード番号によって同順位に差を付けることはありません。</p>
        </section>

        <section aria-labelledby="provisional">
          <h2 id="provisional">11. 暫定順位</h2>
          <p>
            暫定順位（適格文献が {t.provisionalItems}～{t.officialItems - 1} 件、または単一の出版年の文献のみ）では、順位、パーセンタイルおよび四分位に「暫定」と表示し（例：暫定 C-Q2）、Zone は付与しません。暫定の学術誌も分野内での位置を保持するため、公式の学術誌のパーセンタイルは、暫定の学術誌を表示するかどうかに左右されません。
          </p>
        </section>

        <section aria-labelledby="subjects">
          <h2 id="subjects">12. 分野の割り当て</h2>
          <p>
            各学術誌には、<Link href={L('/subjects/')}>POSI 主題分類</Link>（PSC）の主分野を 1 つ割り当てます。PSC は 6 つの大分野と 42 の分野からなり、学術誌の OpenAlex トピックから固定の対応表を用いて算出します。
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>割り当て</th><th>規則</th><th>順位付け</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">高い信頼度</td><td className="text-[15px]">最も比重の大きい分野が、学術誌のトピック全体の 35% 以上かつ次点の分野の 1.5 倍以上を占め、学術誌の著作物が 50 件以上あること。</td><td>あり</td></tr>
                <tr><td className="font-medium whitespace-nowrap">暫定</td><td className="text-[15px]">最も比重の大きい分野はあるが、著作物が 50 件未満であるか、明確な差がないこと。</td><td>なし</td></tr>
                <tr><td className="font-medium whitespace-nowrap">学際</td><td className="text-[15px]">支配的な分野も大分野もないこと。</td><td>なし</td></tr>
                <tr><td className="font-medium whitespace-nowrap">未分類</td><td className="text-[15px]">トピックデータがないこと。</td><td>なし</td></tr>
              </tbody>
            </table>
          </div>
          <p>編集者が確認した主分野を優先します。確認は分類が正しいかどうかを記録するものであり、四分位がより良くなる分野に学術誌を移すことはありません。</p>
        </section>

        <section aria-labelledby="snapshots">
          <h2 id="snapshots">13. ランキングのスナップショット</h2>
          <p>
            学術誌の索引は、Crossref と OpenAlex のデータを ISSN で統合して構築し、毎日更新します。引用データは一定の周期で収集します。各周期で、すべての収録誌の PCS と PNCI を算出し、スナップショット日を明記した引用ランキングの版を公開します。すべての順位に、算出に用いたスナップショットとモデルを明記します。公開済みの版を再計算して差し替えることはありません。{RANKING_SNAPSHOT ? <>現在のスナップショット：{formatMonth('ja', RANKING_SNAPSHOT)}（{RANKING_SNAPSHOT}）。</> : <>PNCI-1.0 の初版はまだ公開されていません。</>}
          </p>
        </section>

        <section aria-labelledby="versions">
          <h2 id="versions">14. バージョン管理</h2>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <tbody>
                {[
                  ['評価体系', EVALUATION_EDITION_VERSION],
                  ['引用ランキング', RANKING_VERSION],
                  ['PNCI', PNCI_VERSION],
                  ['POSI Zone', ZONES_EDITION_VERSION],
                  ['AJR', '2026 年 10 月の再評価から AJR-E-1.2、AJR-M-1.2 および根拠充足規則 EC-1.1（以前の評価：AJR-E-1.1。それ以前に公開した AJR-M 評価はなし）、評価尺度 AJR-RATING-1.0'],
                  ['PQF', 'PQF v1.0'],
                  ['PCI、PCS', 'PCI-1.0、PCS-1.0'],
                  ['主題対応表', 'PSC-CROSSWALK-0.3'],
                ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="font-mono text-[14px]">{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p>
            計算式または閾値の変更は新しいバージョンとし、<Link href={L('/announcements/')}>お知らせ</Link>で告知します。廃止したもの：PCS に基づく四分位（PCS-Q）、ライフサイクル四分位（E-Q、M-Q）および PCI に基づく Citation Q。出典と検証については<Link href={L('/docs/provenance/')}>来歴と検証</Link>をご覧ください。
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2 id="limitations">15. 限界</h2>
          <ul>
            <li>引用指標は引用実績を測るものであり、学術的な質のすべての側面を測るものではありません。</li>
            <li>引用の慣行は分野によって異なります。</li>
            <li>PNCI は、分野間の差やデータベースの網羅性の差を縮小しますが、完全に取り除くことはできません。</li>
            <li>新しい学術誌や小規模な学術誌では、推定値が不安定になることがあります。そのため POSI は、標本数、網羅率および分野の規模に最低要件を設けています。</li>
            <li>ランキングは、ある時点のスナップショットにおける学術誌を示すものであり、個々の論文や研究者を評価するものではありません。<Link href={L('/responsible-use/')}>責任ある利用</Link>をご覧ください。</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
