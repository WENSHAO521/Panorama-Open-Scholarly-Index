import Link from 'next/link'
import { getAllRecords } from '@/lib/records-data'
import { toIndexRecord, freshnessOf, VERIFICATION, FRESHNESS, type Verification, type Freshness } from '@/lib/records'
import { PageHeader, SectionTitle, VerificationPill, FreshnessTag, fmt } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { RECORDS_KO } from '@/i18n/records-ko'

export const meta = {
  title: '출처 추적 및 검증',
  description: 'POSI가 검증 상태와 최신성을 지정하고, 출처의 우선순위를 정하며, 중복을 해결하고 소규모 표본을 표시하는 방법.',
}

const L = (p: string) => localizedHref('ko', p)

const TIERS = [
  { name: '영구 식별자', body: 'ISSN, ISSN-L, DOI 접두사, OpenAlex 출처 ID. 발급 등록기관에서 확인한 뒤에만 검증됨으로 표시합니다.' },
  { name: '개방형 등록기관 메타데이터', body: 'Crossref, OpenAlex, DOAJ 및 ISSN Portal. 그대로 사용하며 출처 등록기관을 표시합니다.' },
  { name: '출판사 표명 정보', body: '학술지가 밝힌 발행 주기, 동료 심사 방식, 라이선스 및 국가. 관찰된 사실이 아니라 표명된 내용으로 기록합니다.' },
  { name: '산출된 값', body: '이름과 버전이 명시된 규격에 따라 posi-engine이 산출한 주제, 등급 및 인용 지표.' },
]

export function Page() {
  const all = getAllRecords()
  const idx = all.map(toIndexRecord)
  const byV = idx.reduce<Record<string, number>>((a, r) => { a[r.v] = (a[r.v] ?? 0) + 1; return a }, {})
  const byF = all.reduce<Record<string, number>>((a, j) => { const f = freshnessOf(j); a[f] = (a[f] ?? 0) + 1; return a }, {})

  return (
    <div className="space-y-16">
      <PageHeader locale="ko" title="출처 추적 및 검증" crumbs={[{ label: '문서', href: L('/docs/') }, { label: '출처 추적' }]}>
        <p>
          모든 레코드에는 확인된 정도와 최근 변경 시점이 표시됩니다. 식별자를 가장 먼저 확인하고 개방형 출처를 우선하며, 단지 그럴듯해 보인다는 이유로 값의 상태를 높이지 않습니다.
        </p>
      </PageHeader>

      <section aria-labelledby="verification">
        <SectionTitle id="verification" aside={`레코드 ${fmt(idx.length)}건`}>검증 상태</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>상태</th><th>규칙</th><th className="num">레코드 수</th></tr></thead>
            <tbody>
              {(Object.keys(VERIFICATION) as Verification[]).map(v => (
                <tr key={v}>
                  <td className="whitespace-nowrap"><VerificationPill v={v} locale="ko" /></td>
                  <td className="text-[15px]">{RECORDS_KO.verification[v].rule}</td>
                  <td className="num">{fmt(byV[v] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          상태는 레코드의 식별 정보에 관한 것이며 학술지의 질을 나타내지 않습니다. 확인 필요로 표시된 Discovered 레코드가 우수한 학술지일 수도 있으며, POSI가 아직 레코드를 확인하지 않았다는 뜻일 뿐입니다.
        </p>
      </section>

      <section aria-labelledby="freshness">
        <SectionTitle id="freshness">최신성</SectionTitle>
        <ul className="states">
          {(Object.keys(FRESHNESS) as Freshness[]).map(f => (
            <li key={f}>
              <div>
                <FreshnessTag f={f} locale="ko" />
                <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{RECORDS_KO.freshness[f].rule}</p>
              </div>
              <b>{fmt(byF[f] ?? 0)}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
          학술지 레코드에는 6~12개월의 기준 기간을 사용합니다. 최신성은 각 레코드의 갱신 시각을 데이터 기준일과 비교하여 계산하며 추정하지 않습니다.
        </p>
      </section>

      <section aria-labelledby="order">
        <SectionTitle id="order">출처의 우선순위</SectionTitle>
        <ol className="lines">
          {TIERS.map(t => (
            <li key={t.name}>
              <h3 className="h3">{t.name}</h3>
              <p className="mt-1" style={{ color: 'var(--muted)' }}>{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px]">각 필드의 근거 유형은 <Link href={L('/docs/schema/')} className="tlink">레코드 스키마</Link>에 있습니다.</p>
      </section>

      <section aria-labelledby="dedup" className="doc">
        <h2 id="dedup" style={{ marginTop: 0 }}>중복 및 동일성</h2>
        <p>
          레코드는 ISSN-L, 표준 ISSN 쌍, OpenAlex 출처 ID의 순서로 식별자를 대조하여 병합합니다. 학술지명이 비슷하다는 이유만으로 두 레코드를 병합하지 않습니다. 식별자 이전 과정에서 발견된 모든 중복 가능 항목은 실시간 조회로 해결했습니다. 166개 그룹을 병합하고 5개 그룹이 서로 다름을 확인했으며, 불명확하게 남은 항목은 없습니다. 감사 기록은 <Link href={L('/datasets/#audits')}>데이터셋</Link>에서 볼 수 있습니다.
        </p>
        <p>
          알 수 없는 값은 알 수 없는 상태로 둡니다. 찾지 못한 ISSN, 연도, 출판사 또는 라이선스는 null로 저장하고 &ldquo;기록 없음&rdquo;으로 표시하며 추정값으로 채우지 않습니다.
        </p>

        <h2>소규모 표본</h2>
        <p>
          매우 적은 문헌으로 산출한 인용 지표는 모든 레코드 페이지에 표시합니다. 5건 미만은 <em>참고용</em>, 5~19건은 <em>제한된 표본</em>입니다. 이 표시는 수치와 함께 제공되므로, 논문 3건에서 나온 값이 300건에서 나온 것처럼 읽히지 않습니다.
        </p>

        <h2>표명된 내용과 관찰된 내용</h2>
        <p>
          학술지가 스스로 밝힌 내용(동료 심사 방식, 발행 주기, 라이선스)은 POSI나 등록기관이 관찰한 내용(등록 논문, DOAJ 등재, ISSN 국가)과 구분합니다. 레코드 페이지에서 별도의 항목으로 표시하여 표명된 내용이 측정 결과로 제시되지 않게 합니다.
        </p>
      </section>
    </div>
  )
}
