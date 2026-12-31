import Link from 'next/link'
import { PQF_STATUS_BANDS, type PqfStatus } from '@/lib/evaluation/rules'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/ko/terms'
import { PQF } from '../shared/EditorialPolicy'

export const meta = {
  title: '편집 정책',
  description: 'POSI가 학술지를 색인하는 방법, 핵심 컬렉션을 인증하는 방법, 수록 상태를 검토·변경하고 이의를 처리하는 방법.',
}

const L = (p: string) => localizedHref('ko', p)

/** What each PQF factor assesses, by code. */
const FACTOR_BODY: Record<string, string> = {
  JTF: '공개된 거버넌스, 편집 정책, 저자 부담 비용 및 심사자 지침.',
  MQF: 'Crossref에 기탁된 논문 단위 식별자, 초록, 키워드 및 참고문헌 목록.',
  EGF: '확인할 수 있는 편집위원회, 지리적 다양성 및 심사자의 독립성.',
  TDF: '기계 판독이 가능한 논문 메타데이터, 정상 작동하는 DOI 링크 및 접근 가능한 학술지 페이지.',
  CVF: 'Crossref, OpenAlex 및 OpenCitations에서 확인할 수 있는 인용 데이터와 공개된 참고문헌 목록.',
  RIF: '철회, 유사도 검사, 데이터 이용 가능성, 윤리 및 저자 자격에 관한 정책.',
}

// Status bands from the central evaluation module (POSI-EVAL-1.0 § 2).
const OUTCOME_RESULT: Record<PqfStatus, string> = {
  eligible: '핵심 컬렉션에 등재합니다.',
  review_required: '결정 전에 편집팀이 검토합니다.',
  insufficient_evidence: '등재하지 않습니다. 부족한 근거를 공개한 뒤 다시 신청할 수 있습니다.',
  not_eligible: '등재하지 않습니다.',
}

const OUTCOMES = PQF_STATUS_BANDS.map(([status, min], i) => [
  PQF_STATUS[status],
  i === 0 ? `${min.toFixed(2)} 이상` : min === 0 ? `${PQF_STATUS_BANDS[i - 1][1]} 미만` : `${min.toFixed(2)}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`,
  OUTCOME_RESULT[status],
])

const STATES = [
  ['계속 심사', '모든 핵심 컬렉션 학술지를 최소 연 1회 동일한 기준으로 다시 확인하며, 우려가 제기되면 더 일찍 확인합니다.'],
  ['경고', '정책 페이지가 삭제되었거나 편집위원회를 더 이상 확인할 수 없는 경우처럼 구체적이고 해결되지 않은 우려가 있는 상태입니다. POSI가 출판사에 답변을 요청하는 동안 학술지 레코드에 표시합니다.'],
  ['정지', '경고가 기한 내에 해결되지 않았거나 인용 진실성 문제가 확인된 경우입니다. 해당 지표는 사유를 명시하고 공개를 보류합니다. 레코드는 계속 표시합니다.'],
  ['철회 요청', '출판사의 요청에 따른 것으로 사유를 묻지 않습니다. 진실성 문제로 간주하지 않습니다.'],
  ['발행 종료', '학술지가 발행을 중단한 경우입니다. 레코드에 마지막 발행일을 보존합니다.'],
  ['등재 취소', '정지 사유가 해결되지 않았거나 중대한 진실성 위반이 확인되어 핵심 컬렉션에서 영구 제외하는 것입니다. 레코드에 사유를 명시합니다.'],
  ['복원', '정지되거나 등재 취소된 학술지가 문제를 해결하면 신규 신청과 동일한 평가를 거쳐 복귀할 수 있습니다.'],
]

const CONTENTS: [string, string][] = [
  ['tiers', '두 가지 수록 단계'],
  ['certification', '핵심 컬렉션 인증'],
  ['evidence', '근거 기준'],
  ['review', '계속 심사 및 수록 변경'],
  ['principles', '원칙'],
  ['appeals', '정정 및 이의 신청'],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="편집 정책" crumbs={[{ label: 'POSI', href: L('/') }, { label: '소개', href: L('/about/') }, { label: '편집 정책' }]}>
        <p className="max-w-[68ch]">
          학술지가 POSI에 수록되는 방법, 핵심 컬렉션을 인증하는 방법, 수록 상태를 검토하고 변경하는 방법을 설명합니다.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ko" />

      <div className="doc">
        <section aria-labelledby="tiers">
          <h2 id="tiers">1. 두 가지 수록 단계</h2>
          <h3>색인 등재</h3>
          <p>
            ISSN이 있고 Crossref에 등록되었거나 OpenAlex에 기술된 모든 학술지를 색인합니다. 색인 학술지는 <Link href={L('/journals/')}>학술지 디렉터리</Link>에 표시되고 프로필 페이지를 가지며, <Link href={L('/rankings/')}>순위</Link> 대상이 될 수 있고, 게재 문헌에는 <Link href={L('/certificate/')}>색인 증명서</Link>를 발급할 수 있습니다. ISSN이 없는 학술지는 색인하지 않습니다. 레코드는 ISSN으로만 대조하며 학술지명으로 대조하지 않습니다.
          </p>
          <h3>핵심 컬렉션</h3>
          <p>
            <Link href={L('/core-collection/')}>핵심 컬렉션</Link>은 인증을 신청하고 POSI Quality Framework(PQF)에 따른 편집 평가를 통과한 학술지로 구성됩니다. 신청을 통해서만 등재됩니다. 핵심 컬렉션 학술지는 POSI 전체와 증명서에 표시됩니다.
          </p>
        </section>

        <section aria-labelledby="certification">
          <h2 id="certification">2. 핵심 컬렉션 인증</h2>
          <p>
            출판사는 <Link href={L('/certification/')}>인증 신청서</Link>를 통해 신청합니다. 학술지가 이미 색인되어 있어야 합니다. POSI는 학술지 웹사이트, 등록기관 메타데이터 및 기탁된 논문 메타데이터 등 공개된 근거만 평가합니다. 결정은 영업일 기준 10~20일 이내에 내립니다.
          </p>
          <h3>평가 기준</h3>
          <p>
            PQF는 여섯 가지 요소를 100점 만점으로 평가합니다. 각 요소의 기준별로 충족 여부를 판단하고, 충족한 기준의 비율에 따라 점수를 부여합니다.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>요소</th><th>평가 내용</th><th className="num">배점</th></tr></thead>
              <tbody>
                {PQF.map((f, i) => (
                  <tr key={f.code}>
                    <td className="whitespace-nowrap"><span className="font-mono text-[14px] mr-2" style={{ color: 'var(--muted)' }}>{f.code}</span>{PQF_FACTORS[i]}</td>
                    <td className="text-[15px]">{FACTOR_BODY[f.code]}</td>
                    <td className="num">{f.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>결과</h3>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>상태</th><th>PQF 점수</th><th>처리</th></tr></thead>
              <tbody>
                {OUTCOMES.map(([s, r, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium">{s}</td><td className="whitespace-nowrap font-mono text-[14px]">{r}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            PQF는 자격 및 품질 체계에 관한 평가입니다. 인용 순위 지표가 아니며 인용 사분위나 POSI Zone을 결정하지 않습니다. PQF는 등재 여부만 결정하고 학술지의 순위를 매기지 않으며, 이전 PQF 레코드에 남아 있는 문자 등급은 공개하지 않습니다. 인용 순위는 <Link href={L('/methodology/#ranking')}>평가 방법론</Link>에 설명된 대로 PNCI로 산출합니다.
          </p>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence">3. 근거 기준</h2>
          <ul>
            <li>식별자(ISSN, ISSN-L, DOI 접두사, OpenAlex ID)는 발급 등록기관에서 확인한 뒤에만 레코드를 검증됨으로 표시합니다.</li>
            <li>등록기관 메타데이터는 출처 등록기관과 함께 기록합니다.</li>
            <li>동료 심사 방식이나 발행 주기처럼 학술지가 밝힌 내용은 관찰된 사실이 아니라 표명된 내용으로 기록합니다.</li>
            <li>산출된 값에는 산출에 사용한 방법론 버전을 표시합니다.</li>
          </ul>
          <p>
            각 상태를 지정하는 방법은 <Link href={L('/docs/provenance/')}>출처 추적 및 검증</Link>을 참조하십시오.
          </p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review">4. 계속 심사 및 수록 변경</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <tbody>
                {STATES.map(([s, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium align-top">{s}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>수록 변경 사항은 <Link href={L('/announcements/')}>소식</Link>에 공지합니다.</p>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles">5. 원칙</h2>
          <ul>
            <li>학술지의 접근 방식이나 다른 데이터베이스의 등재 여부는 그 자체로 수록, 경고 또는 제외의 사유가 되지 않습니다.</li>
            <li>모든 경고, 정지 및 등재 취소에는 근거를 명시합니다.</li>
            <li>레코드를 공지 없이 삭제하지 않습니다. 레코드의 이력은 계속 공개합니다.</li>
            <li>점수, 순위 또는 사분위를 수동으로 정하거나 변경하지 않습니다.</li>
            <li>Panorama Scholarly Group이 발행하는 학술지도 동일한 기준으로 평가합니다. <Link href={L('/coi/')}>이해 상충 공개</Link>를 참조하십시오.</li>
          </ul>
        </section>

        <section aria-labelledby="appeals">
          <h2 id="appeals">6. 정정 및 이의 신청</h2>
          <p>
            출판사는 근거 자료와 함께 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>으로 레코드 정정을 요청하거나 인증 결정, 경고, 정지 또는 등재 취소에 이의를 신청할 수 있습니다. 이의 신청은 공개된 기준에 따라 다시 확인합니다. 독립 검토자가 임명될 때까지는 POSI가 직접 결정하고 답변에 그 사실을 밝힙니다. 검토하는 동안 레코드에 이의 신청 상태를 표시합니다.
          </p>
        </section>
      </div>
    </div>
  )
}
