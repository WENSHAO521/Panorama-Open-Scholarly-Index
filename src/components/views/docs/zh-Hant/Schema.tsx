import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { BASIS_ZH_HANT, FIELD_DESCRIPTION_ZH_HANT, INDEX_NOTE_ZH_HANT, fieldSourceZhHant } from '@/i18n/records-zh-Hant'

export const meta = {
  title: '記錄結構',
  description: 'POSI 期刊記錄的全部欄位：類型、溯源依據、來源與含義，以及索引檔案中使用的短鍵。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="zh-Hant" title="記錄結構" crumbs={[{ label: '文件', href: L('/docs/') }, { label: '記錄結構' }]}>
        <p className="max-w-[65ch]">
          期刊記錄的欄位，發布於 <span className="font-mono">/data/journal/&#123;code&#125;.json</span> 及 Discovered 分片檔案中。每個欄位都註明其依據，以免將自行聲明內容誤認為測量結果。機器可讀版本：<a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>。
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">溯源依據</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="zh-Hant" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{BASIS_ZH_HANT[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">欄位</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>欄位</th><th>類型</th><th>依據</th><th>來源</th><th>含義</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="zh-Hant" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{fieldSourceZhHant(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_ZH_HANT[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">索引檔案鍵名</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          <span className="font-mono">/data/index/</span> 下的檔案使用單字母鍵名以減小體積；CSV 版本使用完整列名。
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>鍵</th><th>欄位</th><th>說明</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_ZH_HANT[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          <span className="font-mono">k</span> 與 <span className="font-mono">v</span> 的賦值方式詳見<Link href={L('/docs/provenance/')} className="tlink">資料溯源與核驗</Link>。
        </p>
      </section>
    </div>
  )
}
