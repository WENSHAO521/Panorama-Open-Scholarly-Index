import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'データの出典と利用',
  description: 'POSI データの出典、更新頻度、およびダウンロードと再利用の方法。',
}

const L = (p: string) => localizedHref('ja', p)

const SOURCES = [
  ['Crossref', '学術誌一覧、ISSN、DOI 数、論文メタデータ、PNCI と PCS に用いる文献単位の被引用数、証明書の確認', '毎日'],
  ['OpenAlex', '学術誌プロフィール、トピック、年別の出版数と被引用数、h 指数、オープンアクセスと DOAJ の状況、文献検索', '毎日（検索はリアルタイム）'],
  ['DataCite', '文献検索に統合するレコード。DataCite に DOI を登録している学術誌（Zenodo を含む）の論文は、学術誌の文献一覧に表示し、Crossref に著作物がない場合は AJR の論文データと PCS にも使用。OpenAlex から応答がない場合の文献ページ', '検索と一覧はリアルタイム、AJR と PCS は実行のたび'],
  ['Zenodo', '文献検索に統合するレコード。上記の提供元から応答がない場合、文献ページにファイルとライセンスを含む Zenodo レコードを表示', 'リアルタイム'],
  ['学術誌のウェブサイト', 'AJR の根拠：編集ガバナンス、査読、研究公正および透明性に関する方針', '毎月（コアコレクション）'],
  ['POSI 編集部', 'コアコレクションのレコード、PQF 評価、検証済みの分類、認証の決定', '決定のたび'],
]

const FORMATS = [
  ['学術誌ディレクトリ', '主題分野ごとの CSV', <Link key="j" href={L('/journals/')}>学術誌</Link>],
  ['引用ランキング', 'PSC 分野ごとの CSV と JSON', <Link key="r" href={L('/rankings/')}>ランキング</Link>],
  ['学術誌レコード', 'レコードごとの JSON', <Link key="d" href={L('/datasets/')}>データのダウンロード</Link>],
  ['文献検索の結果', 'CSV、BibTeX および RIS', <Link key="p" href={L('/publications/')}>文献</Link>],
  ['完全なデータスナップショット', 'JSON、バージョン管理あり', <Link key="s" href={L('/datasets/')}>データのダウンロード</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="データの出典と利用" crumbs={[{ label: 'ドキュメント', href: L('/docs/') }, { label: 'データの出典と利用' }]}>
        <p className="max-w-[68ch]">
          POSI データの出典、更新頻度、およびダウンロードと再利用の方法を説明します。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="sources">
          <h2 id="sources">出典</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>出典</th><th>用途</th><th>更新</th></tr></thead>
              <tbody>
                {SOURCES.map(([s, u, f]) => (
                  <tr key={s}><td className="font-medium whitespace-nowrap">{s}</td><td className="text-[15px]">{u}</td><td className="text-[15px] min-w-[130px]">{f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>レコードの各値には出典を明記します。登録機関の値は登録のとおりに示し、出版社の申告には申告である旨を表示します。<Link href={L('/docs/provenance/')}>来歴と検証</Link>をご覧ください。</p>
        </section>

        <section aria-labelledby="formats">
          <h2 id="formats">ダウンロード</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>データ</th><th>形式</th><th>場所</th></tr></thead>
              <tbody>
                {FORMATS.map(([d, f, w]) => (
                  <tr key={d as string}><td className="font-medium whitespace-nowrap">{d}</td><td className="text-[15px]">{f}</td><td className="text-[15px]">{w}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>各項目の定義は<Link href={L('/docs/schema/')}>レコードスキーマ</Link>に掲載しています。すべてのダウンロードファイルに、作成に用いた評価方法のバージョンと日付を明記します。</p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">ライセンスと出典表示</h2>
          <p>
            POSI のデータは CC BY 4.0 で公開しています。次のとおり引用してください：<em lang="en">Panorama Open Scholarly Index (POSI), Panorama Scholarly Group Ltd., accessed [date]</em>。第三者のメタデータには元のライセンスが適用されます。OpenAlex のデータは CC0 で、Crossref のメタデータは制限なく利用できます。
          </p>
        </section>

        <section aria-labelledby="api">
          <h2 id="api">開発者向け API</h2>
          <p>
            検索サーバーも API キーもありません。開発者向けのインターフェースは、<span className="font-mono text-[14px]">data.posi.panorama-sg.com</span> で提供する、バージョン管理された静的データ層です。仕様は <a href="/openapi.json">OpenAPI 3.1 文書</a>に記載しています。<span className="font-mono text-[14px]">/current.json</span> から開始し、スナップショットまたはリリースのマニフェストで来歴と評価方法のバージョンを確認し、<span className="font-mono text-[14px]">SHA256SUMS</span> でファイルを検証したうえで、コレクション全体をダウンロードしてください。サーバー側の絞り込み、検索およびページ分割には対応していないため、クライアント側で絞り込んでください。日付付きのスナップショットは正式なリリースではありません。再現可能な研究では、リリース識別子（例：POSI-R-2026.1）を引用してください。欠損値は項目がないか null であり、0 で埋めることはありません。
          </p>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">訂正</h2>
          <p>
            登録機関のデータは提供元で訂正します。出版社は会員アカウントから Crossref を更新でき、OpenAlex はサポートフォームで訂正を受け付けています。POSI は次回の日次更新で変更を反映します。POSI のレコードと分類については <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> にご連絡ください。
          </p>
        </section>
      </div>
    </div>
  )
}
