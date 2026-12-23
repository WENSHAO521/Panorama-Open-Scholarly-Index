import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR-M: 성숙 단계 학술지 평가',
  description: 'AJR-M은 첫 발행 후 60개월 이상인 학술지를 평가하여 AJR 점수(0~100)와 AJR 등급(A+~D)을 부여합니다. 초기 단계 평가 기준으로 산출하지 않습니다.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="AJR-M: 성숙 단계 학술지 평가" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">첫 발행 후 60개월 이상인 학술지에 적용합니다(2026년 10월 재평가부터 <code>AJR-M-1.2</code>).</p>
      </PageHeader>
      <div className="doc">
        <p>
          AJR-M은 인용 성과와 함께 발행 실적, 거버넌스, 기반, 도달 범위 및 투명성을 평가합니다. 성숙 단계 학술지에는 <Link href={L('/ratings/early-stage/')}>AJR-E</Link> 기준을 적용하지 않습니다. AJR-M 평가가 실시되기 전에는 학술지 페이지에 &ldquo;AJR-M: 아직 평가되지 않음&rdquo;으로 표시됩니다. 누락된 근거는 평가 범위를 좁힐 뿐 0점으로 처리하지 않습니다.
        </p>
        <AjrCommon locale="ko" />
      </div>
    </div>
  )
}
