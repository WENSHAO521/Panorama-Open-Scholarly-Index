import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E: 초기 단계 학술지 평가',
  description: 'AJR-E는 첫 발행 후 12~59개월인 학술지를 근거에 기반한 일곱 가지 영역으로 평가하여 AJR 점수(0~100)와 AJR 등급(A+~D)을 부여합니다.',
}

const L = (p: string) => localizedHref('ko', p)

/** In the order of DIMENSIONS. */
const DIMENSION_NAMES = ['편집 거버넌스 및 동료 심사', '연구 진실성 및 출판 윤리', '메타데이터 및 디지털 출판 기반', '발행 안정성 및 운영 성과', '학술 성과의 질적 신호', '학술적 도달 범위 및 집중도', '개방성, 데이터 및 투명성']

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="AJR-E: 초기 단계 학술지 평가" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">첫 발행 후 12~59개월인 학술지에 적용합니다(2026년 10월 재평가부터 <code>AJR-E-1.2</code>, 이전에는 <code>AJR-E-1.1</code>).</p>
      </PageHeader>
      <div className="doc">
        <h2 id="dimensions">평가 영역</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>영역</th><th className="num">배점</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p], i) => <tr key={d}><td>{DIMENSION_NAMES[i]}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          점수는 근거 확보율이 충분할 때 공개합니다. 80% 이상이면 공식, 60% 이상이면 잠정 점수로 표시합니다. 그보다 낮거나 논문 표본이 너무 작으면 평가하지 않고 그 사유를 표시합니다. 점수는 근거로만 산출하며 수동으로 정하지 않습니다.
        </p>
        <AjrCommon locale="ko" />
        <p>60개월부터는 <Link href={L('/ratings/mature/')}>AJR-M</Link>을 적용합니다.</p>
      </div>
    </div>
  )
}
