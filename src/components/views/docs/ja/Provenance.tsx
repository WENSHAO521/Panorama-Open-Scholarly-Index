import Link from 'next/link'
import { getAllRecords } from '@/lib/records-data'
import { toIndexRecord, freshnessOf, VERIFICATION, FRESHNESS, type Verification, type Freshness } from '@/lib/records'
import { PageHeader, SectionTitle, VerificationPill, FreshnessTag, fmt } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { RECORDS_JA } from '@/i18n/records-ja'

export const meta = {
  title: '来歴と検証',
  description: 'POSI における検証状態と新しさの付与方法、出典の優先順位、重複の解決方法、および小規模な標本の表示方法。',
}

const L = (p: string) => localizedHref('ja', p)

const TIERS = [
  { name: '永続的識別子', body: 'ISSN、ISSN-L、DOI プレフィックス、OpenAlex ソース ID。発行元の登録機関と照合したうえで、検証済みとします。' },
  { name: 'オープンな登録機関のメタデータ', body: 'Crossref、OpenAlex、DOAJ および ISSN Portal。そのまま用い、取得元の登録機関を表示します。' },
  { name: '出版社の申告情報', body: '学術誌が述べた刊行頻度、査読方式、ライセンスおよび国。観察された事実ではなく、申告として記録します。' },
  { name: '算出値', body: '名称とバージョンを明示した仕様に基づき、posi-engine が算出した主題、評価および引用指標。' },
]

export function Page() {
  const all = getAllRecords()
  const idx = all.map(toIndexRecord)
  const byV = idx.reduce<Record<string, number>>((a, r) => { a[r.v] = (a[r.v] ?? 0) + 1; return a }, {})
  const byF = all.reduce<Record<string, number>>((a, j) => { const f = freshnessOf(j); a[f] = (a[f] ?? 0) + 1; return a }, {})

  return (
    <div className="space-y-16">
      <PageHeader locale="ja" title="来歴と検証" crumbs={[{ label: 'ドキュメント', href: L('/docs/') }, { label: '来歴' }]}>
        <p>
          すべてのレコードに、確認の程度と最近の変更時期を示します。識別子を最初に確認し、オープンな出典を優先します。もっともらしく見えるという理由だけで、値の状態を引き上げることはありません。
        </p>
      </PageHeader>

      <section aria-labelledby="verification">
        <SectionTitle id="verification" aside={`${fmt(idx.length)} レコード`}>検証状態</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>状態</th><th>規則</th><th className="num">レコード数</th></tr></thead>
            <tbody>
              {(Object.keys(VERIFICATION) as Verification[]).map(v => (
                <tr key={v}>
                  <td className="whitespace-nowrap"><VerificationPill v={v} locale="ja" /></td>
                  <td className="text-[15px]">{RECORDS_JA.verification[v].rule}</td>
                  <td className="num">{fmt(byV[v] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          この状態はレコードの識別情報に関するもので、学術誌の質を示すものではありません。「要確認」と表示された Discovered レコードが優れた学術誌であることもあります。POSI がまだレコードを確認していないことを示すにすぎません。
        </p>
      </section>

      <section aria-labelledby="freshness">
        <SectionTitle id="freshness">新しさ</SectionTitle>
        <ul className="states">
          {(Object.keys(FRESHNESS) as Freshness[]).map(f => (
            <li key={f}>
              <div>
                <FreshnessTag f={f} locale="ja" />
                <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{RECORDS_JA.freshness[f].rule}</p>
              </div>
              <b>{fmt(byF[f] ?? 0)}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
          学術誌レコードには 6～12 か月の基準期間を用います。新しさは、各レコードの更新日時をデータ基準日と比較して算出し、推定することはありません。
        </p>
      </section>

      <section aria-labelledby="order">
        <SectionTitle id="order">出典の優先順位</SectionTitle>
        <ol className="lines">
          {TIERS.map(t => (
            <li key={t.name}>
              <h3 className="h3">{t.name}</h3>
              <p className="mt-1" style={{ color: 'var(--muted)' }}>{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px]">各項目の根拠の種類は<Link href={L('/docs/schema/')} className="tlink">レコードスキーマ</Link>に掲載しています。</p>
      </section>

      <section aria-labelledby="dedup" className="doc">
        <h2 id="dedup" style={{ marginTop: 0 }}>重複と同一性</h2>
        <p>
          レコードは、ISSN-L、正規の ISSN の組、OpenAlex ソース ID の順に識別子を照合して統合します。誌名の類似のみを理由に 2 つのレコードを統合することはありません。識別子の移行時に見つかった重複の可能性は、すべてリアルタイムの照会により解決しました。166 組を統合し、5 組を別個のものと確認し、判断できないものは残っていません。監査の記録は<Link href={L('/datasets/#audits')}>データセット</Link>に掲載しています。
        </p>
        <p>
          不明な値は不明のままとします。見つからなかった ISSN、年、出版社またはライセンスは null として保存し、「記録なし」と表示します。推測で埋めることはありません。
        </p>

        <h2>小規模な標本</h2>
        <p>
          ごく少数の文献から算出した引用指標には、すべてのレコードページでその旨を表示します。5 件未満は<em>参考値</em>、5～19 件は<em>限られた標本</em>です。この表示は数値とともに示すため、論文 3 件に基づく値が 300 件に基づく値のように解釈されることはありません。
        </p>

        <h2>申告と観察</h2>
        <p>
          学術誌が自ら述べた内容（査読方式、刊行頻度、ライセンス）は、POSI または登録機関が観察した内容（登録論文、DOAJ への収録、ISSN の国）と区別します。レコードページでは別々の項目に分けて表示し、申告を測定結果として示すことはありません。
        </p>
      </section>
    </div>
  )
}
