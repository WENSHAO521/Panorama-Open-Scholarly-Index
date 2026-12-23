import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { TOPICS } from '../shared/Contact'

export const meta = {
  title: '联系我们',
  description: '就期刊认证、记录更正、收录证书与数据事宜联系 POSI 编辑团队。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

// Subject lines stay in English: the editorial office files requests by them.
const TOPICS_ZH = [
  { topic: '核心合集认证', subject: TOPICS[0].subject, body: '请通过认证申请表提交，表单会为您生成邮件内容。', href: '/certification/', cta: '申请认证' },
  { topic: '记录更正', subject: TOPICS[1].subject, body: 'POSI 记录中的 ISSN、出版商、学科类别或其他信息有误。登记机构数据须在 Crossref 或 OpenAlex 处更正，详见数据来源说明。', href: '/docs/data/#corrections', cta: '数据来源与获取' },
  { topic: '申诉', subject: TOPICS[2].subject, body: '对认证决定、警示、暂停或除名提出申诉，并附上支持证据。', href: '/editorial-policy/#appeals', cta: '申诉程序' },
  { topic: '收录证书', subject: TOPICS[3].subject, body: '有关证书或证书验证的问题。', href: '/docs/certificates/', cta: '证书说明' },
  { topic: '数据与许可', subject: TOPICS[4].subject, body: '批量数据、再利用与署名。', href: '/datasets/', cta: '数据下载' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="联系我们" crumbs={[{ label: 'POSI', href: L('/') }, { label: '关于', href: L('/about/') }, { label: '联系我们' }]}>
        <p className="max-w-[68ch]">
          请发送邮件至 <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a>，并使用与您的请求对应的邮件主题。我们会在两至三个工作日内确认收到。
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS_ZH.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                邮件主题：<span className="font-mono" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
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
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>认证评审需十至二十个工作日。</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
