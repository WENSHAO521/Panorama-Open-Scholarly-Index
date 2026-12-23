import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'お問い合わせ',
  description: '認証、レコードの訂正、証明書およびデータに関する POSI 編集部へのお問い合わせ。',
}

const L = (p: string) => localizedHref('ja', p)

// Subject lines stay in English, as the editorial team sorts enquiries by them.
const TOPICS = [
  { topic: 'コアコレクションの認証', subject: 'POSI Certification: [Journal title]', body: '認証申請書から申請してください。申請書がメールの本文を作成します。', href: '/certification/', cta: '認証を申請' },
  { topic: 'レコードの訂正', subject: 'POSI Correction: [Journal title or ISSN]', body: 'POSI レコードの ISSN、出版社、主題分野その他の情報に誤りがある場合。登録機関のデータは Crossref または OpenAlex で訂正します。「データの出典と利用」をご覧ください。', href: '/docs/data/#corrections', cta: 'データの出典と利用' },
  { topic: '異議申し立て', subject: 'POSI Appeal: [Journal title]', body: '認証の決定、警告、停止または収録の取り消しに対する異議申し立て。根拠資料を添えてください。', href: '/editorial-policy/#appeals', cta: '異議申し立ての手続き' },
  { topic: '収録証明書', subject: 'POSI Certificate: [Certificate number]', body: '証明書またはその検証に関するお問い合わせ。', href: '/docs/certificates/', cta: '証明書の仕組み' },
  { topic: 'データとライセンス', subject: 'POSI Data', body: '大量データ、再利用および出典表示。', href: '/datasets/', cta: 'データのダウンロード' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="お問い合わせ" crumbs={[{ label: 'POSI', href: L('/') }, { label: '概要', href: L('/about/') }, { label: 'お問い合わせ' }]}>
        <p className="max-w-[68ch]">
          用件に応じた件名を付けて、<a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a> 宛てにメールをお送りください。2～3 営業日以内に受領を通知します。
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                件名：<span className="font-mono" lang="en" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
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
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>認証審査には 10～20 営業日を要します。</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
