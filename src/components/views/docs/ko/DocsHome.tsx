import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: '문서',
  description: 'POSI 공식 문서: 정책, 평가 방법론, 데이터 출처, 레코드 스키마 및 출처 추적.',
}

export function Page() {
  const sections = docsNav(getMessages('ko').docs)
  return (
    <div>
      <PageHeader locale="ko" title="문서">
        <p className="max-w-[62ch]">
          Panorama Open Scholarly Index의 정책, 평가 방법론 및 데이터 문서.
        </p>
      </PageHeader>
      <div className="docs-index">
        {sections.map(section => (
          <section key={section.title}>
            <div>
              <h2 className="h2">{section.title}</h2>
              <p>{section.blurb}</p>
            </div>
            <ul>
              {section.links.filter(l => l.href !== '/docs/').map(l => (
                <li key={l.href}><Link href={localizedHref('ko', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
