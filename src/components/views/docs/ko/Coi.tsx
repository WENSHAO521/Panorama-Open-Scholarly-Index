import Link from 'next/link'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '이해 상충 공개',
  description: 'Panorama Scholarly Group은 POSI와 학술지를 모두 발행합니다. 해당 학술지와 적용되는 보호 조치를 공개합니다.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length

  return (
    <div>
      <PageHeader locale="ko" title="이해 상충 공개" crumbs={[{ label: 'POSI', href: L('/') }, { label: '소개', href: L('/about/') }, { label: '이해 상충 공개' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd.는 POSI를 발행하는 동시에 학술지도 발행합니다. 핵심 컬렉션 학술지 {core}종 중 {psg.length}종을 Panorama Scholarly Group이 발행합니다.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">보호 조치</h2>
          <ul>
            <li>Panorama Scholarly Group이 발행하는 학술지는 다른 모든 학술지와 동일한 PQF 기준으로 평가하며 가중치를 조정하지 않습니다.</li>
            <li>순위, 백분위 및 사분위는 버전이 관리되는 계산 코드가 등록기관 데이터로 산출합니다. 정기 계산 이외의 변경은 근거와 함께 공개 등록부에 기록해야 합니다.</li>
            <li>모든 평가는 누구나 학술지 웹사이트와 Crossref 및 OpenAlex 레코드에서 확인할 수 있는 공개 근거에 기반합니다.</li>
            <li>이 관계는 소개 페이지와 이 페이지에 공개하며, 해당 학술지는 아래에 나열합니다.</li>
          </ul>
          <p>
            독자는 이들 학술지의 결과를 해석할 때 이 관계를 고려해야 하며, 투고할 학술지를 선택할 때 POSI의 결과에만 의존해서는 안 됩니다.
          </p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Panorama Scholarly Group이 발행하는 학술지</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>학술지</th><th>ISSN</th></tr></thead>
              <tbody>
                {psg.map(j => (
                  <tr key={j.id}>
                    <td><Link href={L(`/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                    <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RelatedPartySections locale="ko" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">문제 제기</h2>
          <p>
            학술지 평가에 관한 우려 사항은 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>으로 보낼 수 있습니다. <Link href={L('/editorial-policy/#appeals')}>편집 정책</Link>의 이의 신청 절차에 따라 처리합니다.
          </p>
        </section>
      </div>
    </div>
  )
}
