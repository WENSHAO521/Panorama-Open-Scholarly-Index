import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '책임 있는 이용',
  description: 'POSI의 학술지 순위, 인증 및 데이터를 이용하는 바람직한 방법과 피해야 할 방법.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="책임 있는 이용" crumbs={[{ label: 'POSI', href: L('/') }, { label: '소개', href: L('/about/') }, { label: '책임 있는 이용' }]}>
        <p className="max-w-[68ch]">
          POSI는 연구 평가에 관한 샌프란시스코 선언(DORA)과 라이덴 선언의 원칙을 따릅니다. 학술지 수준의 지표는 학술지를 설명하는 것이며, 개별 논문이나 연구자에 대한 판단을 대신해서는 안 됩니다.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">적절한 이용</h2>
          <ul>
            <li>학술지를 찾고 식별하며 ISSN, 출판사, 오픈 액세스 상태 및 등록기관 레코드를 확인하는 것.</li>
            <li>PNCI 분야 내 순위, 백분위, 인용 사분위 및 POSI Zone을 사용해 같은 주제 분야의 학술지를 인용 성과로 비교하는 것.</li>
            <li>학술지가 색인되어 있는지 또는 핵심 컬렉션으로 인증되었는지 확인하는 것.</li>
            <li>색인 증명서로 문헌이 색인 학술지에 게재되었음을 증명하는 것.</li>
            <li>CC BY 4.0에 따라 데이터를 이용하여 학술 출판을 연구하는 것.</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">피해야 할 이용</h2>
          <ul>
            <li>개별 논문이나 연구자를 게재 학술지의 순위로 판단하는 것.</li>
            <li>POSI 순위를 채용, 승진, 정년 보장 또는 연구비 지원 결정의 유일한 근거로 사용하는 것.</li>
            <li>인용 관행이 서로 다른 주제 분야 간에 인용 사분위, Zone 또는 원래의 인용 점수를 비교하는 것.</li>
            <li>POSI 인용 사분위(C-Q1~C-Q4)를 다른 서비스의 사분위와 동일하게 취급하는 것.</li>
            <li>PQF 점수를 순위로, AJR 등급(A+~D)을 사분위로 해석하는 것.</li>
            <li>색인 등재를 학술지에 게재된 모든 논문에 대한 보증으로 간주하는 것.</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">알려진 한계</h2>
          <ul>
            <li>인용 수는 Crossref에서 가져오며 출판사가 기탁한 내용에 의존하므로 출판사와 분야에 따라 데이터 범위가 다릅니다.</li>
            <li>주제 분류는 OpenAlex 주제로 산출합니다. 주제가 뚜렷하지 않은 학술지는 분야별 순위를 매기지 않습니다.</li>
            <li>신생 학술지나 소규모 학술지는 인용 추정치가 불안정할 수 있습니다. POSI는 최소 표본, 데이터 범위 및 분야 규모 요건을 적용하고, 이를 완전히 충족하지 못한 순위는 잠정으로 표시합니다.</li>
            <li>PNCI는 학문 분야와 데이터베이스 수록 범위의 차이를 줄이지만 완전히 없앨 수는 없습니다. 인용 지표는 인용 성과를 측정하며 학술적 질의 모든 측면을 측정하지 않습니다.</li>
            <li>Panorama Scholarly Group은 POSI와 수록 학술지의 일부를 모두 발행합니다. <Link href={L('/coi/')}>이해 상충 공개</Link>를 참조하십시오.</li>
          </ul>
          <p>각 수치의 산출 방법은 <Link href={L('/methodology/')}>평가 방법론</Link>에 설명되어 있습니다.</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">POSI 인용</h2>
          <p className="formula" lang="en">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            데이터를 재사용할 때에는 Crossref와 OpenAlex 등 각 레코드에 표시된 원출처도 함께 밝혀야 합니다. 라이선스는 <Link href={L('/docs/data/#license')}>데이터 출처 및 이용</Link>에 설명되어 있습니다.
          </p>
        </section>
      </div>
    </div>
  )
}
