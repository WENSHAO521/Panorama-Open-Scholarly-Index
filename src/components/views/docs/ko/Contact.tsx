import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '문의',
  description: '인증, 레코드 정정, 증명서 및 데이터에 관한 POSI 편집팀 문의 안내.',
}

const L = (p: string) => localizedHref('ko', p)

// Subject lines stay in English, as the editorial team sorts enquiries by them.
const TOPICS = [
  { topic: '핵심 컬렉션 인증', subject: 'POSI Certification: [Journal title]', body: '인증 신청서를 통해 신청하십시오. 신청서가 이메일 내용을 작성해 줍니다.', href: '/certification/', cta: '인증 신청' },
  { topic: '레코드 정정', subject: 'POSI Correction: [Journal title or ISSN]', body: 'POSI 레코드의 ISSN, 출판사, 주제 분야 또는 기타 정보가 잘못된 경우. 등록기관 데이터는 Crossref 또는 OpenAlex에서 정정해야 합니다. 데이터 출처를 참조하십시오.', href: '/docs/data/#corrections', cta: '데이터 출처 및 이용' },
  { topic: '이의 신청', subject: 'POSI Appeal: [Journal title]', body: '인증 결정, 경고, 정지 또는 등재 취소에 대한 이의 신청. 근거 자료를 함께 제출해야 합니다.', href: '/editorial-policy/#appeals', cta: '이의 신청 절차' },
  { topic: '색인 증명서', subject: 'POSI Certificate: [Certificate number]', body: '증명서 또는 증명서 검증에 관한 문의.', href: '/docs/certificates/', cta: '증명서 작동 방식' },
  { topic: '데이터 및 라이선스', subject: 'POSI Data', body: '대량 데이터, 재사용 및 출처 표시.', href: '/datasets/', cta: '데이터 다운로드' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="문의" crumbs={[{ label: 'POSI', href: L('/') }, { label: '소개', href: L('/about/') }, { label: '문의' }]}>
        <p className="max-w-[68ch]">
          요청 유형에 맞는 제목으로 <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a>에 이메일을 보내십시오. 영업일 기준 2~3일 이내에 접수를 확인합니다.
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                이메일 제목: <span className="font-mono" lang="en" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
              </p>
              <Link href={L(t.href)} className="tlink mt-2 inline-block text-[15px]">{t.cta}</Link>
            </li>
          ))}
        </ul>

        <aside>
          <address className="not-italic text-[17px] leading-relaxed">
            <p className="font-medium" style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</p>
            <p className="mt-1" style={{ color: 'var(--ink-2)' }}>
              Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
              625 Nathan Road, Kowloon<br />
              Hong Kong SAR
            </p>
            <p className="mt-3"><a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a></p>
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>인증 심사에는 영업일 기준 10~20일이 걸립니다.</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
