import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PosiGrades } from '@/components/PosiGrades'
import { ZONE_SHARE } from '@/i18n/pages/ja/terms'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: 'POSI 評価の読み方',
  description: 'POSI 評価バッジの読み方：コアコレクションの区分、AJR 評価、引用四分位および POSI Zone の意味と付与方法。',
}

const L = (p: string) => localizedHref('ja', p)

const PARTS: [string, string, string, React.ReactNode][] = [
  ['区分', 'コア · 収録済み', 'コア収録誌は、認証を申請し、PQF 編集評価に合格しています。Crossref または OpenAlex に登録されたその他のすべての学術誌は「収録済み」であり、PQF の再審査で基準に達しなかった以前の認証誌も含まれます。', <Link key="t" href={L('/editorial-policy/#certification')}>編集方針</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), '公開された根拠に基づく絶対的なライフサイクル評価で、コア収録誌のみが対象です。四分位ではなく、多くの学術誌が同じ評価になることがあります。', <Link key="a" href={L('/ratings/')}>AJR 評価</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', '引用四分位：PSC 主題分野内における学術誌の PNCI パーセンタイルを、4 つの等しい区間に分けたものです。', <Link key="q" href={L('/methodology/#quartiles')}>引用四分位</Link>],
  ['Zone', Object.keys(ZONE_SHARE).join(' · '), `POSI Zone：同じパーセンタイルを段階的に区分したものです。${Object.entries(ZONE_SHARE).map(([z, s]) => `Zone ${z}：${s}`).join('、')}。`, <Link key="z" href={L('/methodology/#zones')}>POSI Zone</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="POSI 評価の読み方" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評価方法', href: L('/methodology/') }, { label: 'POSI 評価' }]}>
        <p className="max-w-[68ch]">
          POSI のすべての学術誌には、どのページでも同じ評価バッジを表示します。コレクションの区分に続けて、付与されている場合は AJR 評価（コア収録誌のみ）、引用四分位および POSI Zone を示します。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">例</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="core" ajr="A−" quartile="Q1" zone={1} locale="ja" />
            <span style={{ color: 'var(--muted)' }}>認証済みで、評価と順位のある学術誌</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" quartile="Q3" zone={3} locale="ja" />
            <span style={{ color: 'var(--muted)' }}>収録済み、順位あり、評価なし</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" showEmpty locale="ja" />
            <span style={{ color: 'var(--muted)' }}>収録済み、順位未定</span>
          </div>
        </div>
        <h2 id="parts">各部分の意味</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>部分</th><th>値</th><th>意味</th><th>方法</th></tr></thead>
            <tbody>
              {PARTS.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="値" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="意味" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="方法" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          まだ付与されていない部分は、省略するかダッシュで示します。{!RANKING_AVAILABLE && 'PNCI-1.0 に基づく引用ランキングの初版は次のデータサイクルで算出します。それまでは、いずれの学術誌にも C-Q と Zone はありません。'}暫定の値には「暫定」と表示します。
        </p>
        <h2 id="not">POSI 評価が示さないもの</h2>
        <ul>
          <li>Web of Science や Scopus の表示ではなく、両者から独立しています。POSI は、学術誌が SCIE、SSCI、AHCI または ESCI に収録されているかどうかを記録しません。各学術誌のページから Clarivate の Master Journal List にアクセスして確認できます。Scopus については、Elsevier が公開した Scopus 収録誌リストに基づく状況をリストの日付とともに示し、学術誌の Scopus ページにリンクします。PubMed については、NLM の PubMed 引用誌リストへの収録の有無を示し、MEDLINE への収録状況を記載した NLM Catalog レコードにリンクします。</li>
          <li>学術誌を表すものであり、個々の論文や研究者を表すものではありません。<Link href={L('/responsible-use/')}>責任ある利用</Link>をご覧ください。</li>
          <li>出版社、編集者または出資者が評価を手動で変更することはできません。<Link href={L('/editorial-policy/')}>編集方針</Link>をご覧ください。</li>
        </ul>
      </div>
    </div>
  )
}
