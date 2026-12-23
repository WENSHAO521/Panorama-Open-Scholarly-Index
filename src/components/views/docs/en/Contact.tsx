import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { TOPICS } from '../shared/Contact'

export const meta = {
  title: 'Contact',
  description: 'Contact the POSI editorial team about certification, record corrections, certificates and data.',
}

export function Page() {
  return (
    <div>
      <PageHeader title="Contact" crumbs={[{ label: 'POSI', href: '/' }, { label: 'About', href: '/about/' }, { label: 'Contact' }]}>
        <p className="max-w-[68ch]">
          Write to <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a> with the subject line
          for your request. Enquiries are acknowledged within two to three business days.
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                Subject: <span className="font-mono" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
              </p>
              <Link href={t.href} className="tlink mt-2 inline-block text-[15px]">{t.cta}</Link>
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
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>Certification reviews take ten to twenty business days.</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
