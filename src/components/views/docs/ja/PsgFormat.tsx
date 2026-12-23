import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { Table } from '../shared/PsgFormat'

export const meta = {
  title: 'PSG 著者・出版年方式の引用形式',
  description:
    'PSG 著者・出版年方式の引用形式 - Panorama Scholarly Group の公式引用標準。本文中の引用、参考文献一覧の規則、および学術誌、図書、データセット、ソフトウェア、AI ツール、多言語資料の例を示します。',
}

const L = (p: string) => localizedHref('ja', p)

const CONTENTS: [string, string][] = [
  ['in-text', '本文中の引用'],
  ['reference-list', '参考文献一覧の形式'],
  ['rules', '固定規則'],
  ['batch', '一括変換'],
  ['definition', '公式の定義'],
]

function Example({ children, intext }: { children: React.ReactNode; intext?: string }) {
  return (
    <>
      <div className="formula" lang="en" style={{ fontSize: 13, lineHeight: 1.6, overflowWrap: 'anywhere', marginTop: '0.75rem' }}>{children}</div>
      {intext && <p className="text-[14px]">本文中の引用：<code>{intext}</code></p>}
    </>
  )
}

export function Page() {
  return (
    <div>
      <PageHeader
        locale="ja"
        title="PSG 著者・出版年方式の引用形式"
        crumbs={[{ label: 'POSI', href: L('/') }, { label: 'ドキュメント', href: L('/docs/') }, { label: 'PSG 形式' }]}
      >
        <p>
          PSG 形式は、Panorama Scholarly Group の著者・出版年方式の引用形式です。Chicago 形式の著者・出版年方式の構造と、APA を参考にしたデジタルメタデータの慣行に従い、DOI の正規化、多言語の参考文献、データセット、ソフトウェア、AI ツールおよび参考文献の公正性に関する規則を加えています。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ja" />

      <div className="doc">
        <div className="formula mb-12">
          <p>基本形式</p>
          <p lang="en" style={{ overflowWrap: 'anywhere' }}>
            Author. Year. &ldquo;Article Title.&rdquo; <em>Journal Name</em> Volume, no. Issue: Pages. https://doi.org/…
          </p>
        </div>

        <section aria-labelledby="in-text">
          <h2 id="in-text">1. 本文中の引用</h2>
          <p>PSG の本文中の引用では、丸括弧内に著者と年を示します。姓のみを記し、著者と年の間にコンマを入れません。</p>
          <Table
            head={['種類', 'PSG 形式']}
            rows={[
              ['著者 1 名', '(Smith 2024)'],
              ['著者 2 名', '(Smith and Lee 2024)'],
              ['著者 3 名', '(Smith, Lee, and Wang 2024)'],
              ['著者 4 名以上', '(Smith et al. 2024)'],
              ['ページ番号あり', '(Smith 2024, 25)'],
              ['ページ範囲', '(Smith 2024, 25–27)'],
              ['複数の文献', '(Chen 2021; Kim 2022; Smith 2024)'],
              ['年の記載なし', '(Smith n.d.)'],
              ['同一著者、同一年', '(Smith 2024a, 2024b)'],
            ]}
          />
        </section>

        <section aria-labelledby="reference-list">
          <h2 id="reference-list">2. 参考文献一覧の形式</h2>

          <h3>学術論文</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First, and First Last. Year. &ldquo;Title.&rdquo; Journal Vol, no. Issue: Pages. https://doi.org/…</code></p>
          <Example intext="(Smith, Lee, and Wang 2024)">
            Smith, John A., Helen K. Lee, and Ming Wang. 2024. &ldquo;Artificial Intelligence and Administrative
            Reform in Local Government.&rdquo; <em>Journal of Public Governance and Society</em> 12, no. 2: 45–63.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>論文番号（ページ範囲なし）</h3>
          <Example intext="(Chen and Park 2023)">
            Chen, Li, and Sungho Park. 2023. &ldquo;Digital Learning Anxiety among University Students.&rdquo;{' '}
            <em>Educational Psychology Review</em> 35, no. 2: Article 108. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>図書</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First. Year. Book Title: Subtitle. Place: Publisher.</code></p>
          <Example intext="(Giddens 1991)">
            Giddens, Anthony. 1991. <em>Modernity and Self-Identity: Self and Society in the Late Modern Age.</em>{' '}
            Stanford: Stanford University Press.
          </Example>

          <h3>図書の章</h3>
          <Example intext="(Lee 2022, 60)">
            Lee, Hyun K. 2022. &ldquo;Artificial Intelligence in Public Administration.&rdquo; In <em>Digital
            Governance in Asia</em>, edited by John Smith and Robert Brown, 55–78. Singapore: Springer.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>ウェブページ</h3>
          <Example intext="(Panorama Scholarly Group 2026)">
            Panorama Scholarly Group. 2026. &ldquo;Publication Ethics.&rdquo; Accessed June 24, 2026.
            https://example.com/publication-ethics
          </Example>

          <h3>政府または機関の報告書</h3>
          <Example intext="(Ministry of Education 2024)">
            Ministry of Education. 2024. <em>Annual Report on Higher Education Development.</em> Seoul:
            Ministry of Education. https://example.gov/report
          </Example>

          <h3>中国語の資料</h3>
          <p>原題の後に英訳を角括弧で示します。著者名はローマ字（拼音）で表記します。</p>
          <Example intext="(Wang and Li 2023)">
            Wang, Ming, and Hua Li. 2023. &ldquo;数字治理背景下的公共服务改革 [Public Service Reform in the
            Context of Digital Governance].&rdquo; <em>公共行政研究 [Public Administration Research]</em> 15,
            no. 2: 45–58. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>韓国語の資料</h3>
          <Example intext="(Kim 2024)">
            Kim, Minsoo. 2024. &ldquo;공공기관의 디지털 전환과 조직성과 [Digital Transformation and
            Organizational Performance in Public Institutions].&rdquo; <em>한국행정학보 [Korean Public
            Administration Review]</em> 58, no. 1: 101–125. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>データセット</h3>
          <Example intext="(Lee 2024)">
            Lee, Sungho. 2024. <em>Survey Data on Digital Public Service Satisfaction in South Korea.</em>{' '}
            Data set. Zenodo. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>ソフトウェア / GitHub リポジトリ</h3>
          <Example intext="(Chen 2024)">
            Chen, Li. 2024. <em>OJS Reference Checker.</em> Source code. GitHub.
            https://github.com/example/ojs-reference-checker
          </Example>

          <h3>AI ツール</h3>
          <Example intext="(OpenAI 2026)">
            OpenAI. 2026. <em>ChatGPT.</em> Large language model. https://chat.openai.com/
          </Example>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">3. 固定規則</h2>
          <Table
            head={['要素', 'PSG の規則']}
            rows={[
              ['本文中の引用の様式', '丸括弧内に著者と年を記載し、間にコンマを入れない'],
              ['年の位置', '参考文献一覧では著者の後、括弧なし'],
              ['同一著者、同一年', '参考文献一覧と本文中の引用の両方で、標題順に a、b、c を年に付ける（2024a、2024b）'],
              ['年の記載なし', '年の代わりに n.d. と記載'],
              ['論文の標題', '曲線の引用符 “ ” を用い、ピリオドは閉じ引用符の内側に置く'],
              ['図書、報告書、データセット、ソフトウェアの標題', 'イタリック体、引用符なし、末尾にピリオド'],
              ['誌名', 'イタリック体。プレーンテキストでは書式なし'],
              ['巻と号', '12, no. 2'],
              ['ページ範囲', '45–63（ハイフンではなくエンダッシュ）'],
              ['論文番号', 'Article 108（ページ範囲の代わりに記載）'],
              ['DOI の形式', '必ず https://doi.org/… の形式'],
              ['DOI または URL の後', 'ピリオドなし'],
              ['多言語の標題', '原題 + 角括弧内の [英訳]'],
              ['著者の接続語', 'and（& は不可）'],
              ['本文中の引用で著者 4 名以上', '筆頭著者の姓 + et al.（et al. の前にコンマなし）'],
              ['著者の表記（筆頭）', 'Last, First（姓、名の順）'],
              ['著者の表記（2 人目以降）', 'First Last（名、姓の順）'],
            ]}
          />
        </section>

        <section aria-labelledby="batch">
          <h2 id="batch">4. 一括変換</h2>
          <p>
            <Link href={L('/cite/')}>引用文献ジェネレーター</Link>は、100 件以上の参考文献を一度に PSG 形式へ変換します（最大 1,000 件）。DOI を 1 行に 1 件ずつ貼り付けるか、APA、AMA、MLA、Chicago、IEEE、Harvard、GB/T 形式の参考文献一覧を貼り付けるか、BibTeX、RIS または CSL JSON の書き出しファイルを開いてください。DOI は Crossref で一括照会し、OpenAlex で補完します。DOI のない参考文献は標題で照合し、DOI で確認できない一致には確認が必要である旨を表示します。同一の変換内に同じ著者による同じ年の著作物がある場合は、標題順に a、b、c を年に付け、参考文献と本文中の引用の両方に反映します。結果は文字順に並べ替え、コピーまたはダウンロードできます。
          </p>
        </section>

        <section aria-labelledby="definition">
          <h2 id="definition">5. 公式の定義</h2>
          <div className="callout">
            <p>
              <strong>PSG 形式</strong>は、Panorama Scholarly Group の公式の著者・出版年方式の引用形式です。Chicago 形式の著者・出版年方式の構造、APA を参考にしたデジタルメタデータの慣行、ならびに DOI の正規化、多言語の参考文献、データセット、ソフトウェア、AI ツールおよび参考文献の公正性に関する PSG 独自の規則を用います。
            </p>
          </div>
        </section>

        <p className="text-[14px]" style={{ marginTop: '2.5rem' }}>
          <Link href={L('/cite/')}>引用文献ジェネレーター</Link> · <Link href={L('/editorial-policy/')}>編集方針</Link> · <Link href={L('/about/')}>POSI について</Link>
        </p>
      </div>
    </div>
  )
}
