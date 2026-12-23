import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { Table } from '../shared/PsgFormat'

export const meta = {
  title: 'PSG 著者–出版年引文格式',
  description: 'PSG 著者–出版年引文格式：Panorama Scholarly Group 的官方引文標準，涵蓋文內引用、參考文獻清單規則，以及期刊、圖書、資料集、軟體、AI 工具與多語種文獻的示例。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const CONTENTS_ZH_HANT: [string, string][] = [
  ['in-text', '文內引用'],
  ['reference-list', '參考文獻清單格式'],
  ['rules', '固定規則'],
  ['batch', '批次轉換'],
  ['definition', '官方定義'],
]

// The examples are references as they are written, in English; only the explanations are translated.
function ExampleZh({ children, intext }: { children: React.ReactNode; intext?: string }) {
  return (
    <>
      <div className="formula" style={{ fontSize: 13, lineHeight: 1.6, overflowWrap: 'anywhere', marginTop: '0.75rem' }}>{children}</div>
      {intext && <p className="text-[14px]">文內引用：<code>{intext}</code></p>}
    </>
  )
}

export function Page() {
  return (
    <div>
      <PageHeader
        locale="zh-Hant"
        title="PSG 著者–出版年引文格式"
        crumbs={[{ label: 'POSI', href: L('/') }, { label: '文件', href: L('/docs/') }, { label: 'PSG 格式' }]}
      >
        <p>
          PSG 格式是 Panorama Scholarly Group 的著者–出版年引文格式。它採用芝加哥格式的著者–出版年結構，在數字後設資料方面參照 APA 的做法，並增加了關於 DOI 規範化、多語種參考文獻、資料集、軟體、AI 工具與參考文獻完整性的規則。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS_ZH_HANT} locale="zh-Hant" />

      <div className="doc">
        <div className="formula mb-12">
          <p>基本格式</p>
          <p style={{ overflowWrap: 'anywhere' }}>
            Author. Year. &ldquo;Article Title.&rdquo; <em>Journal Name</em> Volume, no. Issue: Pages. https://doi.org/…
          </p>
        </div>

        <section aria-labelledby="in-text">
          <h2 id="in-text">1. 文內引用</h2>
          <p>PSG 文內引用採用括號內「著者 出版年」的形式。只寫姓氏；著者與年份之間不加逗號。</p>
          <Table
            head={['類型', 'PSG 格式']}
            rows={[
              ['1 位著者', '(Smith 2024)'],
              ['2 位著者', '(Smith and Lee 2024)'],
              ['3 位著者', '(Smith, Lee, and Wang 2024)'],
              ['4 位及以上著者', '(Smith et al. 2024)'],
              ['註明頁碼', '(Smith 2024, 25)'],
              ['頁碼範圍', '(Smith 2024, 25–27)'],
              ['多個來源', '(Chen 2021; Kim 2022; Smith 2024)'],
              ['無日期', '(Smith n.d.)'],
              ['同一著者同一年份', '(Smith 2024a, 2024b)'],
            ]}
          />
        </section>

        <section aria-labelledby="reference-list">
          <h2 id="reference-list">2. 參考文獻清單格式</h2>

          <h3>期刊文章</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First, and First Last. Year. &ldquo;Title.&rdquo; Journal Vol, no. Issue: Pages. https://doi.org/…</code></p>
          <ExampleZh intext="(Smith, Lee, and Wang 2024)">
            Smith, John A., Helen K. Lee, and Ming Wang. 2024. &ldquo;Artificial Intelligence and Administrative
            Reform in Local Government.&rdquo; <em>Journal of Public Governance and Society</em> 12, no. 2: 45–63.
            https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>文章編號（無頁碼範圍）</h3>
          <ExampleZh intext="(Chen and Park 2023)">
            Chen, Li, and Sungho Park. 2023. &ldquo;Digital Learning Anxiety among University Students.&rdquo;{' '}
            <em>Educational Psychology Review</em> 35, no. 2: Article 108. https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>圖書</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First. Year. Book Title: Subtitle. Place: Publisher.</code></p>
          <ExampleZh intext="(Giddens 1991)">
            Giddens, Anthony. 1991. <em>Modernity and Self-Identity: Self and Society in the Late Modern Age.</em>{' '}
            Stanford: Stanford University Press.
          </ExampleZh>

          <h3>圖書章節</h3>
          <ExampleZh intext="(Lee 2022, 60)">
            Lee, Hyun K. 2022. &ldquo;Artificial Intelligence in Public Administration.&rdquo; In <em>Digital
            Governance in Asia</em>, edited by John Smith and Robert Brown, 55–78. Singapore: Springer.
            https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>網頁</h3>
          <ExampleZh intext="(Panorama Scholarly Group 2026)">
            Panorama Scholarly Group. 2026. &ldquo;Publication Ethics.&rdquo; Accessed June 24, 2026.
            https://example.com/publication-ethics
          </ExampleZh>

          <h3>政府或機構報告</h3>
          <ExampleZh intext="(Ministry of Education 2024)">
            Ministry of Education. 2024. <em>Annual Report on Higher Education Development.</em> Seoul:
            Ministry of Education. https://example.gov/report
          </ExampleZh>

          <h3>中文文獻</h3>
          <p>原文題名後附方括號內的英文譯名。著者姓名使用羅馬字母拼寫（漢語拼音）。</p>
          <ExampleZh intext="(Wang and Li 2023)">
            Wang, Ming, and Hua Li. 2023. &ldquo;數字治理背景下的公共服務改革 [Public Service Reform in the
            Context of Digital Governance].&rdquo; <em>公共行政研究 [Public Administration Research]</em> 15,
            no. 2: 45–58. https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>韓文文獻</h3>
          <ExampleZh intext="(Kim 2024)">
            Kim, Minsoo. 2024. &ldquo;공공기관의 디지털 전환과 조직성과 [Digital Transformation and
            Organizational Performance in Public Institutions].&rdquo; <em>한국행정학보 [Korean Public
            Administration Review]</em> 58, no. 1: 101–125. https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>資料集</h3>
          <ExampleZh intext="(Lee 2024)">
            Lee, Sungho. 2024. <em>Survey Data on Digital Public Service Satisfaction in South Korea.</em>{' '}
            Data set. Zenodo. https://doi.org/10.xxxx/xxxxx
          </ExampleZh>

          <h3>軟體 / GitHub 程式碼庫</h3>
          <ExampleZh intext="(Chen 2024)">
            Chen, Li. 2024. <em>OJS Reference Checker.</em> Source code. GitHub.
            https://github.com/example/ojs-reference-checker
          </ExampleZh>

          <h3>AI 工具</h3>
          <ExampleZh intext="(OpenAI 2026)">
            OpenAI. 2026. <em>ChatGPT.</em> Large language model. https://chat.openai.com/
          </ExampleZh>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">3. 固定規則</h2>
          <Table
            head={['要素', 'PSG 規則']}
            rows={[
              ['文內引用樣式', '括號內「著者 出版年」；著者與年份之間不加逗號'],
              ['年份位置', '在參考文獻清單中緊隨著者之後；不加括號'],
              ['同一著者同一年份', '在參考文獻清單與文內引用中均在年份後加 a、b、c（2024a、2024b），按題名排序'],
              ['無日期', '以 n.d. 代替年份'],
              ['文章題名', '使用彎引號 「 」；句點置於後引號之內'],
              ['圖書、報告、資料集、軟體題名', '斜體，不加引號；以句點結束'],
              ['期刊名', '斜體；純文本副本中不加標記'],
              ['卷與期', '12, no. 2'],
              ['頁碼範圍', '45–63（使用短破折號，而非連字符）'],
              ['文章編號', 'Article 108（代替頁碼範圍）'],
              ['DOI 格式', '必須為 https://doi.org/…'],
              ['DOI 或 URL 之後', '不加句點'],
              ['多語種題名', '原文題名 + 方括號內的 [英文譯名]'],
              ['著者連接詞', '使用 and（不用 &）'],
              ['文內 4 位及以上著者', '第一著者姓氏 + et al.（et al. 前不加逗號）'],
              ['著者格式（第一位）', 'Last, First（姓在前）'],
              ['著者格式（其餘）', 'First Last（自然順序）'],
            ]}
          />
        </section>

        <section aria-labelledby="batch">
          <h2 id="batch">4. 批次轉換</h2>
          <p>
            <Link href={L('/cite/')}>引文生成器</Link>可一次將 100 條以上（最多 1,000 條）參考文獻轉換為 PSG 格式。可以每行貼上一個 DOI，貼上 APA、AMA、MLA、Chicago、IEEE、Harvard 或 GB/T 格式的參考文獻清單，或開啟 BibTeX、RIS 或 CSL JSON 匯出檔案。DOI 會在 Crossref 中批次查詢，以 OpenAlex 作為備用；沒有 DOI 的參考文獻按題名匹配，凡未經 DOI 確認的匹配結果都會標記為待查核。同一次轉換中同一著者同一年份的作品，會在參考文獻及其文內引用中按題名排序加上 a、b、c 年份後綴。結果可按字母排序、複製或下載。
          </p>
        </section>

        <section aria-labelledby="definition">
          <h2 id="definition">5. 官方定義</h2>
          <div className="callout">
            <p>
              <strong>PSG 格式</strong>是 Panorama Scholarly Group 的官方著者–出版年引文格式。它採用芝加哥格式的著者–出版年結構、參照 APA 的數字後設資料做法，以及 PSG 關於 DOI 規範化、多語種參考文獻、資料集、軟體、AI 工具與參考文獻完整性的專門規則。
            </p>
          </div>
        </section>

        <p className="text-[14px]" style={{ marginTop: '2.5rem' }}>
          <Link href={L('/cite/')}>引文生成器</Link> · <Link href={L('/editorial-policy/')}>出版政策</Link> · <Link href={L('/about/')}>關於 POSI</Link>
        </p>
      </div>
    </div>
  )
}
