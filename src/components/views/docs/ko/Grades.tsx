import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PosiGrades } from '@/components/PosiGrades'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { localizedHref } from '@/i18n/alternates'
import { ZONE_SHARE } from '@/i18n/pages/ko/terms'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: 'POSI 등급 읽는 법',
  description: 'POSI 등급 배지: 핵심 컬렉션 여부, AJR 등급, 인용 사분위 및 POSI Zone의 의미와 부여 방법.',
}

const L = (p: string) => localizedHref('ko', p)

const PARTS: [string, string, string, React.ReactNode][] = [
  ['단계', '핵심 컬렉션 · 색인 등재', '핵심 컬렉션 학술지는 인증을 신청하고 PQF 편집 평가를 통과했습니다. Crossref 또는 OpenAlex에 등록된 그 밖의 모든 학술지는 색인 등재이며, PQF 재심사에서 기준에 미달한 이전 인증 학술지도 포함됩니다.', <Link key="t" href={L('/editorial-policy/#certification')}>편집 정책</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), '공개된 근거에 따른 절대적 생애 주기 등급으로, 핵심 컬렉션 학술지에만 부여합니다. 사분위가 아니므로 여러 학술지가 같은 등급을 받을 수 있습니다.', <Link key="a" href={L('/ratings/')}>AJR 등급</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', '인용 사분위: PSC 주제 분야 내 학술지의 PNCI 백분위를 네 개의 같은 구간으로 나눈 것입니다.', <Link key="q" href={L('/methodology/#quartiles')}>인용 사분위</Link>],
  ['Zone', Object.keys(ZONE_SHARE).join(' · '), `POSI Zone: 같은 백분위를 단계별로 나눈 것입니다. ${Object.entries(ZONE_SHARE).map(([z, s]) => `Zone ${z}: ${s}`).join(', ')}.`, <Link key="z" href={L('/methodology/#zones')}>POSI Zone</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="POSI 등급 읽는 법" crumbs={[{ label: 'POSI', href: L('/') }, { label: '평가 방법론', href: L('/methodology/') }, { label: 'POSI 등급' }]}>
        <p className="max-w-[68ch]">
          POSI의 모든 학술지에는 어느 페이지에서나 동일한 등급 배지가 표시됩니다. 컬렉션 단계 다음에, 부여된 경우 AJR 등급(핵심 컬렉션 학술지만), 인용 사분위 및 POSI Zone이 이어집니다.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">예시</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="core" ajr="A−" quartile="Q1" zone={1} />
            <span style={{ color: 'var(--muted)' }}>인증되었으며 등급과 순위가 있는 학술지</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" quartile="Q3" zone={3} />
            <span style={{ color: 'var(--muted)' }}>색인 등재, 순위 있음, AJR 등급 없음</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" showEmpty />
            <span style={{ color: 'var(--muted)' }}>색인 등재, 아직 순위 없음</span>
          </div>
        </div>

        <h2 id="parts">각 항목의 의미</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>항목</th><th>값</th><th>의미</th><th>방법</th></tr></thead>
            <tbody>
              {PARTS.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="값" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="의미" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="방법" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          아직 부여되지 않은 항목은 생략하거나 줄표로 표시합니다.{' '}
          {!RANKING_AVAILABLE && 'PNCI-1.0에 따른 첫 번째 인용 순위판은 다음 데이터 주기에 산출되며, 그때까지는 어떤 학술지에도 C-Q나 Zone이 없습니다. '}
          잠정 값에는 &ldquo;잠정&rdquo;이라고 표시합니다.
        </p>

        <h2 id="not">POSI 등급이 의미하지 않는 것</h2>
        <ul>
          <li>
            Web of Science나 Scopus의 표시가 아니며 두 서비스와 독립적입니다. POSI는 학술지가 SCIE, SSCI, AHCI 또는 ESCI에 등재되어 있는지 기록하지 않으며, 각 학술지 페이지에서 Clarivate의 Master Journal List로 연결하여 확인할 수 있게 합니다. Scopus의 경우 Elsevier가 공개한 Scopus 출처 목록에 명시된 상태를 목록 날짜와 함께 표시하고 해당 Scopus 페이지로 연결합니다. PubMed의 경우 NLM의 PubMed 인용 학술지 목록에 있는지 표시하고, MEDLINE 색인 여부가 명시된 NLM Catalog 레코드로 연결합니다.
          </li>
          <li>학술지를 설명하는 것이며 개별 논문이나 연구자를 설명하지 않습니다. <Link href={L('/responsible-use/')}>책임 있는 이용</Link>을 참조하십시오.</li>
          <li>출판사, 편집자 또는 후원자가 등급을 수동으로 변경할 수 없습니다. <Link href={L('/editorial-policy/')}>편집 정책</Link>을 참조하십시오.</li>
        </ul>
      </div>
    </div>
  )
}
