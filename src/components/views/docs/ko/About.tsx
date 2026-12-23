import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

const L = (p: string) => localizedHref('ko', p)

export function Page({ core, psg }: Data) {
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">서비스</h2>
        <p>POSI는 다음 서비스를 제공하며, 모두 등록 없이 무료로 이용할 수 있습니다.</p>
        <ul>
          <li><Link href={L('/publications/')}>문헌 검색</Link>: 3억 건 이상의 저작물을 검색하고 인용을 내보내며 오픈 액세스 버전으로 이동할 수 있습니다.</li>
          <li><Link href={L('/journals/')}>학술지 디렉터리</Link>: 색인된 모든 학술지를 수록합니다. 각 학술지의 전용 레코드에는 식별자, 연도별 발행 및 인용 실적, 주제 분류, 연구 주제 및 순위가 표시됩니다.</li>
          <li><Link href={L('/core-collection/')}>핵심 컬렉션</Link>: 인증을 신청하고 편집 평가를 통과한 학술지로 구성됩니다.</li>
          <li><Link href={L('/rankings/')}>학술지 인용 순위</Link>: 주제 분야 내에서 PNCI를 기준으로 매기며, 인용 순위, 백분위, 인용 사분위(C-Q1~C-Q4) 및 POSI Zone을 제공합니다.</li>
          <li><Link href={L('/certificate/')}>색인 증명서</Link>: 저자에게 발급하며 누구나 검증할 수 있습니다.</li>
          <li><Link href={L('/datasets/')}>데이터 다운로드</Link>: 학술지 디렉터리, 순위 및 학술지 레코드를 제공합니다.</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">수록 범위</h2>
        <p>
          POSI는 학술지를 색인하며 개별 투고물을 색인하지 않습니다. ISSN이 있고 Crossref에 등록되었거나 OpenAlex에 기술된 학술지가 수록됩니다. 색인된 모든 학술지는 학술지 디렉터리에 등재되며, 인용 데이터가 최소 요건을 충족하는 학술지는 인용 순위에도 포함됩니다. 핵심 컬렉션은 별도의 단계로, 인증을 신청해야만 등재될 수 있습니다. 적용 규칙은 <Link href={L('/editorial-policy/')}>편집 정책</Link>에 명시되어 있습니다.
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">데이터 출처 및 갱신 주기</h2>
        <p>
          학술지 메타데이터는 Crossref와 OpenAlex에서 가져오며 매일 갱신합니다. 문헌 검색에는 DataCite와 Zenodo도 사용합니다. 인용 순위는 매년 12월에 발행하고, 핵심 컬렉션 학술지의 AJR 등급은 매월 검토합니다. 두 가지 모두 <Link href={L('/methodology/')}>평가 방법론</Link>에 문서화된, 버전이 명시된 방법에 따라 산출합니다.
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">독립성 및 진실성</h2>
        <p>
          POSI는 Web of Science, Scopus 및 DOAJ와 독립적입니다. 이들 서비스나 다른 서비스의 등재 여부는 POSI 수록, 핵심 컬렉션 등재, 점수나 순위에 영향을 주지 않습니다. 순위는 버전이 관리되는 계산 코드로 생성하며, 출판사, 편집자, 후원자 또는 직원 누구도 발행된 결과를 수동으로 변경할 수 없습니다.
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">이해 상충</h2>
        <p>
          Panorama Scholarly Group Ltd.는 POSI의 발행 기관이자 학술지의 출판사입니다. 핵심 컬렉션 학술지 {core}종 중 {psg}종을 Panorama Scholarly Group이 발행합니다. 이들 학술지는 다른 모든 학술지와 동일한 기준으로 평가됩니다. 이용자는 이러한 관계를 고려해야 합니다. 해당 학술지는 <Link href={L('/coi/')}>이해 상충 공개</Link>에 나열되어 있습니다.
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">라이선스</h2>
        <p>
          POSI는 오픈 소스입니다. POSI 데이터는 CC BY 4.0 라이선스로, 소프트웨어는 MIT 라이선스로 공개합니다. 제3자 메타데이터에는 원래의 라이선스가 적용됩니다. OpenAlex 데이터는 CC0으로 공개되며, Crossref 메타데이터는 제한 없이 제공됩니다.
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">발행 기관 및 연락처</h2>
        <address className="not-italic mt-3">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>
          문의에는 영업일 기준 2~3일 이내에 접수를 확인합니다. 인증 심사는 영업일 기준 10~20일 이내에 완료합니다. 요청 유형별 이메일 제목은 <Link href={L('/contact/')}>문의</Link> 페이지에 안내되어 있습니다.
        </p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">적절한 이용</h2>
        <p>
          학술지 순위는 학술지를 평가하는 것이며 개별 논문이나 연구자의 질을 측정하지 않습니다. 임용, 승진 또는 연구비 지원 결정의 유일한 근거로 사용해서는 안 됩니다. 자세한 지침은 <Link href={L('/responsible-use/')}>책임 있는 이용</Link>을 참조하십시오.
        </p>
      </section>
    </div>
  )
}
