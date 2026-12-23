import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/ko/terms'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF: 핵심 컬렉션 등재 자격',
  description: 'POSI Quality Framework(PQF)는 0~100점의 점수와 적격, 검토 필요, 근거 부족, 부적격 상태로 핵심 컬렉션 등재 자격을 결정합니다. PQF는 순위가 아닙니다.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="PQF: 핵심 컬렉션 등재 자격" crumbs={[{ label: 'POSI', href: L('/') }, { label: '평가 방법론', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          POSI Quality Framework는 한 가지 질문에 답합니다. 학술지가 핵심 컬렉션에 등재되거나 계속 남을 수 있는가?
        </p>
      </PageHeader>
      <div className="doc">
        <p><strong>PQF는 자격 및 품질 체계에 관한 평가입니다. 인용 순위 지표가 아니며 인용 사분위나 POSI Zone을 결정하지 않습니다.</strong></p>
        <h2 id="score">점수</h2>
        <p>여섯 가지 요소, 총 100점으로 구성됩니다. 각 기준의 충족 여부는 공개된 근거로 판단합니다.</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>요소</th><th className="num">배점</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts], i) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{PQF_FACTORS[i]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">상태</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>PQF 점수</th><th>상태</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">용도</h2>
        <ul>
          <li>PQF는 학술지의 순위를 매기거나 인용 사분위 또는 POSI Zone을 부여하거나 학술적 영향력을 주장하는 데 사용하지 않습니다.</li>
          <li>PQF ≥ 70과 같은 필터로 사용할 수 있으나 기본 정렬 기준으로 사용하지 않습니다.</li>
          <li>이전 PQF 레코드에 남아 있는 문자 등급은 공개하지 않습니다.</li>
        </ul>
        <p>
          등재, 심사 및 이의 신청은 <Link href={L('/editorial-policy/#certification')}>편집 정책</Link>을, PQF와 AJR 및 인용 순위의 관계는 <Link href={L('/methodology/#architecture')}>평가 방법론</Link>을 참조하십시오.
        </p>
      </div>
    </div>
  )
}
