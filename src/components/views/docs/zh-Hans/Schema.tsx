import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { BASIS_ZH, FIELD_DESCRIPTION_ZH, INDEX_NOTE_ZH, fieldSourceZh } from '@/i18n/records-zh-Hans'

export const meta = {
  title: '记录结构',
  description: 'POSI 期刊记录的全部字段：类型、溯源依据、来源与含义，以及索引文件中使用的短键。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="zh-Hans" title="记录结构" crumbs={[{ label: '文档', href: L('/docs/') }, { label: '记录结构' }]}>
        <p className="max-w-[65ch]">
          期刊记录的字段，发布于 <span className="font-mono">/data/journal/&#123;code&#125;.json</span> 及 Discovered 分片文件中。每个字段都注明其依据，以免将自述内容误认为测量结果。机器可读版本：<a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>。
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">溯源依据</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="zh-Hans" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{BASIS_ZH[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">字段</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>字段</th><th>类型</th><th>依据</th><th>来源</th><th>含义</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="zh-Hans" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{fieldSourceZh(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_ZH[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">索引文件键名</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          <span className="font-mono">/data/index/</span> 下的文件使用单字母键名以减小体积；CSV 版本使用完整列名。
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>键</th><th>字段</th><th>说明</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_ZH[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          <span className="font-mono">k</span> 与 <span className="font-mono">v</span> 的赋值方式详见<Link href={L('/docs/provenance/')} className="tlink">数据溯源与核验</Link>。
        </p>
      </section>
    </div>
  )
}
