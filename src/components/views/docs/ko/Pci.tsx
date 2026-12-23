import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '인용 지표: PCI, PNCI 및 PCS',
  description: 'POSI 인용 분석: PCI(출처 인용 영향력, 핵심 컬렉션 학술지만), PNCI(분야, 연도 및 문헌 유형별로 정규화한 공식 인용 순위 지표) 및 PCS(Crossref 기반 보조 지표).',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="인용 지표: PCI, PNCI 및 PCS" crumbs={[{ label: 'POSI', href: L('/') }, { label: '평가 방법론', href: L('/methodology/') }, { label: '인용 지표' }]}>
        <p className="max-w-[68ch]">
          PCI는 POSI 인용 분석의 한 구성 요소입니다. PNCI는 주제별 공식 인용 순위에 사용하는 정규화 지표입니다. PCS는 독립적인 보조 인용 관점을 제공합니다.
        </p>
      </PageHeader>
      <div className="doc">
        <h2 id="pci">PCI — POSI Citation Impact</h2>
        <p>
          2년의 출판 기간에 발행된 학술지의 인용 가능 문헌이 받은 문헌당 인용 수로, OpenAlex 데이터를 사용합니다(<code>PCI-1.0</code>, 5년 기준인 PCI-5도 함께 산출). PCI는 출처의 인용 성과 지표입니다. 분야별로 정규화하지 않으므로 분야 간에 비교하지 않으며 순위를 결정하지 않습니다.
        </p>
        <p>
          PCI는 핵심 컬렉션 지표이며 핵심 컬렉션 학술지에 대해서만 제공합니다. 색인 등재 학술지에는 PCI가 없으며, 인용 성과는 PNCI와 PCS로 나타냅니다.
        </p>
        <h2 id="pnci">PNCI — POSI Normalized Citation Indicator</h2>
        <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
        <p>
          각 적격 문헌의 인용 수를 PSC 분야, 출판 연도 및 문헌 유형이 같은 모든 문헌의 평균 인용 수로 나눈 뒤, 그 비율을 학술지의 문헌 전체에 대해 평균합니다. 1.00은 비교 집단의 평균입니다. 모든 문헌을 비슷한 문헌과 비교하므로 규모가 크다는 이유로 순위가 높아지지 않으며, 오래된 문헌이 최근 문헌보다 큰 비중을 차지하지 않습니다(<code>PNCI-1.0</code>).
        </p>
        <p><strong>인용 사분위와 POSI Zone은 적격 PSC 분야 내 PNCI 백분위를 바탕으로 합니다.</strong> <Link href={L('/methodology/#ranking')}>순위 산정 방법</Link>을 참조하십시오.</p>
        <h2 id="pcs">PCS — POSI Citation Score</h2>
        <p>
          지표 연도 이전의 완전한 4개 연도에 발행된 학술지의 인용 가능 문헌이 Crossref에서 받은 평균 인용 수입니다(<code>PCS-1.0</code>). OpenAlex와 독립적으로 인용 성과를 보여 줍니다.
        </p>
        <p><strong>PCS는 보조 인용 지표이며 POSI의 공식 인용 순위, 인용 백분위, 인용 사분위 또는 POSI Zone을 결정하지 않습니다.</strong></p>
        <h2 id="reading">세 지표를 함께 읽는 방법</h2>
        <ul>
          <li>세 지표는 나란히 표시하며, 평균을 내거나 서로를 보정하는 데 사용하지 않습니다.</li>
          <li>총 인용 수는 학술지를 설명하기 위해 표시하며 순위를 결정하지 않습니다.</li>
          <li>인용 지표는 인용 성과를 측정하며 학술적 질의 모든 측면을 측정하지 않습니다.</li>
        </ul>
      </div>
    </div>
  )
}
