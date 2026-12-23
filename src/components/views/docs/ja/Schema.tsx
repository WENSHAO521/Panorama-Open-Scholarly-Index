import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { FIELD_DESCRIPTION_JA, INDEX_NOTE_JA, RECORDS_JA } from '@/i18n/records-ja'

export const meta = {
  title: 'レコードスキーマ',
  description: 'POSI 学術誌レコードの全項目：型、根拠の種類、出典および意味、ならびに索引ファイルで用いる短縮キー。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="ja" title="レコードスキーマ" crumbs={[{ label: 'ドキュメント', href: L('/docs/') }, { label: 'レコードスキーマ' }]}>
        <p className="max-w-[65ch]">
          <span className="font-mono">/data/journal/&#123;code&#125;.json</span> および Discovered の分割ファイルで公開する学術誌レコードの項目です。申告が測定結果と誤解されないよう、各項目に根拠の種類を示します。機械可読版：<a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">根拠の種類</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="ja" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{RECORDS_JA.basis[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">項目</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>項目</th><th>型</th><th>根拠</th><th>出典</th><th>意味</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="ja" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{RECORDS_JA.source(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_JA[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">索引ファイルのキー</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          <span className="font-mono">/data/index/</span> 以下のファイルは、サイズを抑えるために短いキーを用います。CSV 版では完全な列名を用います。
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>キー</th><th>項目</th><th>備考</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_JA[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          <span className="font-mono">k</span> と <span className="font-mono">v</span> の付与方法は<Link href={L('/docs/provenance/')} className="tlink">来歴と検証</Link>をご覧ください。
        </p>
      </section>
    </div>
  )
}
