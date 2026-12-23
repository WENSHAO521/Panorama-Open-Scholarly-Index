import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR: 학술지 발전 등급',
  description: 'AJR은 핵심 컬렉션 학술지의 생애 주기와 출판 발전 수준을 평가합니다. 창간 후 12~59개월은 AJR-E, 60개월부터는 AJR-M을 적용합니다. 결과는 AJR 점수(0~100)와 A+~D의 AJR 등급이며 사분위가 아닙니다. 핵심 컬렉션 학술지에 대해서만 공개합니다.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="AJR: 학술지 발전 등급" crumbs={[{ label: 'POSI', href: L('/') }, { label: '평가 방법론', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          학술지의 생애 주기와 출판 발전 수준은 어느 정도인가? AJR은 AJR 점수와 AJR 등급으로 답합니다. 모델은 <Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link>와 <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>입니다. AJR은 핵심 컬렉션 학술지에 대해서만 공개합니다.
        </p>
      </PageHeader>
      <div className="doc"><AjrCommon locale="ko" /></div>
    </div>
  )
}
