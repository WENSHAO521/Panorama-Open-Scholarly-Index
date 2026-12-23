import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { TOPICS } from '../shared/Contact'

export const meta = {
  title: '聯絡我們',
  description: '就期刊認證、記錄更正、收錄證書與資料事宜聯絡 POSI 編輯團隊。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

// Subject lines stay in English: the editorial office files requests by them.
const TOPICS_ZH_HANT = [
  { topic: '核心合集認證', subject: TOPICS[0].subject, body: '請透過認證申請表提交，表單會為您生成郵件內容。', href: '/certification/', cta: '申請認證' },
  { topic: '記錄更正', subject: TOPICS[1].subject, body: 'POSI 記錄中的 ISSN、出版商、學科類別或其他資訊有誤。登記機構資料須在 Crossref 或 OpenAlex 處更正，詳見資料來源說明。', href: '/docs/data/#corrections', cta: '資料來源與取得' },
  { topic: '申訴', subject: TOPICS[2].subject, body: '對認證決定、警示、暫停或除名提出申訴，並附上佐證資料。', href: '/editorial-policy/#appeals', cta: '申訴程序' },
  { topic: '收錄證書', subject: TOPICS[3].subject, body: '有關證書或證書驗證的問題。', href: '/docs/certificates/', cta: '證書說明' },
  { topic: '資料與授權', subject: TOPICS[4].subject, body: '批次資料、再利用與署名。', href: '/datasets/', cta: '資料下載' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="聯絡我們" crumbs={[{ label: 'POSI', href: L('/') }, { label: '關於', href: L('/about/') }, { label: '聯絡我們' }]}>
        <p className="max-w-[68ch]">
          請傳送郵件至 <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a>，並使用與您的請求對應的郵件主題。我們會在兩至三個工作日內確認收到。
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS_ZH_HANT.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                郵件主題：<span className="font-mono" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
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
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>認證審查需十至二十個工作日。</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
