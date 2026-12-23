import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '데이터 출처 및 이용',
  description: 'POSI 데이터의 출처와 갱신 주기, 다운로드 및 재사용 방법.',
}

const L = (p: string) => localizedHref('ko', p)

const SOURCES = [
  ['Crossref', '학술지 목록, ISSN, DOI 수, 논문 메타데이터, PNCI 및 PCS 산출용 문헌 단위 인용 수, 증명서 확인', '매일'],
  ['OpenAlex', '학술지 프로필, 주제, 연도별 발행 및 인용 실적, h-index, 오픈 액세스 및 DOAJ 상태, 문헌 검색', '매일, 검색은 실시간'],
  ['DataCite', '문헌 검색에 함께 표시되는 레코드. DOI가 DataCite에 등록된 학술지(Zenodo 포함)의 논문은 학술지 문헌 목록에 사용하며, Crossref에 해당 문헌이 없으면 AJR 논문 데이터와 PCS에도 사용. OpenAlex가 응답하지 않을 때의 문헌 페이지', '검색 및 목록은 실시간, AJR 및 PCS는 산출 시마다'],
  ['Zenodo', '문헌 검색에 함께 표시되는 레코드. 위 출처가 응답하지 않을 때 문헌 페이지에 표시하는 Zenodo 레코드(파일 및 라이선스 포함)', '실시간'],
  ['학술지 웹사이트', 'AJR 근거: 편집 거버넌스, 동료 심사, 연구 진실성 및 투명성 정책', '매월, 핵심 컬렉션'],
  ['POSI 편집팀', '핵심 컬렉션 레코드, PQF 평가, 확인된 분류, 인증 결정', '결정 시마다'],
]

const FORMATS = [
  ['학술지 디렉터리', '주제 분야별 CSV', <Link key="j" href={L('/journals/')}>학술지</Link>],
  ['인용 순위', 'PSC 분야별 CSV 및 JSON', <Link key="r" href={L('/rankings/')}>순위</Link>],
  ['학술지 레코드', '레코드별 JSON', <Link key="d" href={L('/datasets/')}>데이터 다운로드</Link>],
  ['문헌 검색 결과', 'CSV, BibTeX 및 RIS', <Link key="p" href={L('/publications/')}>문헌</Link>],
  ['전체 데이터 스냅샷', 'JSON, 버전 관리', <Link key="s" href={L('/datasets/')}>데이터 다운로드</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="데이터 출처 및 이용" crumbs={[{ label: '문서', href: L('/docs/') }, { label: '데이터 출처 및 이용' }]}>
        <p className="max-w-[68ch]">POSI 데이터의 출처와 변경 주기, 다운로드 및 재사용 방법을 설명합니다.</p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="sources">
          <h2 id="sources">출처</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>출처</th><th>용도</th><th>갱신</th></tr></thead>
              <tbody>
                {SOURCES.map(([s, u, f]) => (
                  <tr key={s}><td className="font-medium whitespace-nowrap">{s}</td><td className="text-[15px]">{u}</td><td className="whitespace-nowrap text-[15px]">{f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            레코드의 모든 값에는 출처가 표시됩니다. 등록기관의 값은 등록기관이 제공한 그대로 표시하고, 출판사가 밝힌 내용은 자체 표명으로 표시합니다. <Link href={L('/docs/provenance/')}>출처 추적 및 검증</Link>을 참조하십시오.
          </p>
        </section>

        <section aria-labelledby="formats">
          <h2 id="formats">다운로드</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>데이터</th><th>형식</th><th>위치</th></tr></thead>
              <tbody>
                {FORMATS.map(([d, f, w]) => (
                  <tr key={d as string}><td className="font-medium whitespace-nowrap">{d}</td><td className="text-[15px]">{f}</td><td className="text-[15px]">{w}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            필드 정의는 <Link href={L('/docs/schema/')}>레코드 스키마</Link>에 있습니다. 모든 다운로드에는 산출에 사용한 방법론 버전과 날짜가 명시됩니다.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">라이선스 및 출처 표시</h2>
          <p>
            POSI 데이터는 CC BY 4.0으로 공개합니다. 인용 형식: <em lang="en">Panorama Open Scholarly Index (POSI), Panorama Scholarly Group Ltd., accessed [date]</em>. 제3자 메타데이터에는 원래의 라이선스가 적용됩니다. OpenAlex 데이터는 CC0이며 Crossref 메타데이터는 제한 없이 이용할 수 있습니다.
          </p>
        </section>

        <section aria-labelledby="api">
          <h2 id="api">개발자 API</h2>
          <p>
            질의 서버와 API 키는 없습니다. 개발자 인터페이스는 <span className="font-mono text-[14px]">data.posi.panorama-sg.com</span>의 버전이 관리되는 정적 데이터 계층이며, <a href="/openapi.json">OpenAPI 3.1 문서</a>에 설명되어 있습니다. <span className="font-mono text-[14px]">/current.json</span>에서 시작하여 스냅샷 또는 릴리스 매니페스트에서 출처와 방법론 버전을 확인하고, <span className="font-mono text-[14px]">SHA256SUMS</span>로 파일을 검증한 뒤 전체 컬렉션을 다운로드하십시오. 서버 측 필터링, 검색 및 페이지 나누기는 제공하지 않으므로 클라이언트에서 필터링해야 합니다. 날짜가 표시된 스냅샷은 공식 릴리스가 아니므로, 재현 가능한 연구에는 릴리스 식별자(예: POSI-R-2026.1)를 인용하십시오. 누락된 값은 생략되거나 null이며 0으로 채우지 않습니다.
          </p>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">정정</h2>
          <p>
            등록기관 데이터는 해당 출처에서 정정합니다. 출판사는 회원 계정을 통해 Crossref 데이터를 수정하고, OpenAlex는 지원 양식으로 정정 요청을 받습니다. POSI는 다음 일일 갱신 때 변경 사항을 반영합니다. POSI 레코드와 분류에 관한 정정은 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>으로 요청하십시오.
          </p>
        </section>
      </div>
    </div>
  )
}
