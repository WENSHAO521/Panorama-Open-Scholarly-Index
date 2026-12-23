import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { MAX_DOIS } from '@/lib/certificate'
import { ZONES_VERSION } from '@/lib/zones'

export const meta = {
  title: '証明書の仕組み',
  description: 'POSI 収録証明書の記載内容、番号の生成方法、およびサーバーを用いない検証方法。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div className="max-w-[820px]">
      <PageHeader locale="ja" title="証明書の仕組み" crumbs={[{ label: 'ドキュメント', href: L('/docs/') }, { label: '証明書' }]}>
        <p>
          収録証明書は、特定の文献が Panorama Open Scholarly Index に収録されていること、および各文献がコアコレクション収録誌に掲載されたかどうかを証明します。<Link href={L('/certificate/')} className="tlink">証明書の発行ページ</Link>から、無料で即時に発行できます。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 style={{ marginTop: 0 }}>POSI の収録対象</h2>
        <p>
          POSI は、Crossref または DataCite に DOI を登録しているか、OpenAlex にソースレコードがあるすべての学術誌を収録します。各 DOI は、doi.org が示す登録機関で確認します。文献は、次のいずれかの場合に収録済みとなります。Crossref がその DOI を学術誌の ISSN のもとで学術論文として保有している場合、DataCite（Zenodo の DOI では Zenodo）が ISSN を持つ学術誌の論文として保有している場合、またはこれらに該当せず、OpenAlex が学術誌を掲載元として記録している場合です。図書、図書の章、データセットおよびプレプリントは学術誌の文献ではないため、証明の対象外です。レコードに学術誌の ISSN がない論文も対象外です。
        </p>
        <p>Google Scholar は公開 API を提供しておらず、自動検索も認めていないため、確認の対象に含めることができません。確認結果には文献ごとに Google Scholar の検索リンクを付け、掲載の有無を手動で確認できるようにしています。</p>
        <p>
          索引のうち、認証を申請して PQF 編集評価に合格した学術誌が<Link href={L('/core-collection/')}>コアコレクション</Link>を構成します。証明書には、各文献の掲載誌のステータスを <strong>Core Collection</strong> または <strong>Indexed</strong> と記載します。
        </p>
        <h2>証明書の記載内容</h2>
        <ul>
          <li>証明書番号、発行日、および確認に用いたデータスナップショット。</li>
          <li>申請者、所属および用途。発行者が入力したとおりに記載し、検証は行いません。</li>
          <li>収録済みの各文献の標題、著者、学術誌、巻、号、ページ、年、DOI、ISSN、収録の根拠となった登録機関、受入番号、学術誌のステータス、および発行日時点の登録機関における被引用数。</li>
          <li>検証用の QR コードとアドレス。</li>
        </ul>
        <p>一度に最大 {MAX_DOIS} 件の DOI を確認できます。収録されていない DOI は件数のみを示し、一覧には記載しません。証明書は英語で発行します。</p>
        <h2>番号の生成方法</h2>
        <p>
          <strong>証明書番号</strong>（<code>PC-XXXX-XXXX-XXXX</code>）は、<code>POSI-CERT-2|date of issue|snapshot|DOIs</code> の SHA-256 の先頭 12 桁（16 進数）です。DOI は小文字に変換して並べ替えます。<strong>受入番号</strong>（<code>POSI-A-XXXXX-XXXXX</code>）は、小文字に変換した DOI の SHA-256 の先頭 10 桁（16 進数）です。そのため、掲載誌の状況が変わっても、文献の受入番号は変わりません。いずれも決定論的に生成され、誰でも再計算できます。コードは <code>src/lib/certificate.ts</code> にあります。
        </p>
        <h2>検証の仕組み</h2>
        <p>検証は、発行済み証明書の台帳に依存しません。証明書の内容から改めて導出します。</p>
        <ul>
          <li>リンクに含まれる発行日、スナップショットおよび DOI 一覧から証明書番号を再計算します。一致しない場合、証明書は改変されています。</li>
          <li>すべての DOI を、Crossref、DataCite、Zenodo、OpenAlex および現在の POSI の索引と再照合します。学術誌がコアコレクションから外れた場合など、発行後の変更を報告します。</li>
        </ul>
        <p>事実を毎回確認し直すため、収録されていない文献を収録済みと記載した証明書は、作成者にかかわらず検証に合格しません。印字された氏名と用途はリンクに含まれず、検証の対象外です。証明書を受け取る側で、本人確認を別途行ってください。</p>
        <h2 id="zone-certificates">Zone 証明書</h2>
        <p>
          <Link href={L('/certificate/zone/')}>Zone 証明書</Link>は、現行の引用ランキングにおける学術誌の <Link href={L('/methodology/#zones')}>POSI Zone</Link> を証明します。これは、PSC 主題分野内の PNCI パーセンタイルに基づく区分です（Zone 1：上位 5%、Zone 2：上位 5～20%、Zone 3：上位 20～50%、Zone 4：下位 50%）。<strong>公式</strong>の Zone（順位付き学術誌が 50 誌以上の分野における公式順位）を持つすべての学術誌について、学術誌のプロフィールページから、申請なしで発行できます。
        </p>
        <ul>
          <li>分野、Zone、引用順位、分野の規模、パーセンタイルおよび引用四分位。</li>
          <li>学術誌の誌名、出版社、ISSN、POSI ID および PNCI、ならびに読み取り元のランキングスナップショット、データスナップショットおよび Zone 規則（<code>{ZONES_VERSION}</code>）。</li>
        </ul>
        <p>
          <strong>証明書番号</strong>（<code>PZ-XXXX-XXXX-XXXX</code>）は、<code>POSI-ZONE-CERT-2|zone rule|date of issue|POSI ID|edition year|category|zone</code> の SHA-256 の先頭 12 桁（16 進数）です。検証時には、学術誌の現行のランキングレコードから再計算します。順位は意図的に含めていません。そのため、証明書は Zone が維持されている限り有効であり、Zone が変わるか、毎年 12 月の新版で版の年が変わると検証に合格しなくなります。コードは <code>src/lib/zone-certificate.ts</code> にあります。
        </p>
        <p>
          2026 年 9 月 28 日より前に発行された証明書は、廃止された PCS に基づく試行（<code>POSI-ZONES-1.0</code>、<code>POSI-ZONE-CERT-1</code>）の Zone を記載しています。このランキングは取り下げられたため、これらの証明書は検証に合格しません。
        </p>
        <h2>適切な利用</h2>
        <p>証明書は、収録状況またはランキングでの位置を記録するものです。文献や学術誌の質を評価するものではありません。<Link href={L('/responsible-use/')}>責任ある利用</Link>をご覧ください。</p>
      </div>
    </div>
  )
}
