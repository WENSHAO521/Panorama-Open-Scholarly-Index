import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { FIELD_DESCRIPTION_KO, INDEX_NOTE_KO, RECORDS_KO } from '@/i18n/records-ko'

export const meta = {
  title: '레코드 스키마',
  description: 'POSI 학술지 레코드의 모든 필드: 유형, 근거 유형, 출처 및 의미와 색인 파일에 사용하는 짧은 키.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="ko" title="레코드 스키마" crumbs={[{ label: '문서', href: L('/docs/') }, { label: '레코드 스키마' }]}>
        <p className="max-w-[65ch]">
          <span className="font-mono">/data/journal/&#123;code&#125;.json</span> 및 Discovered 분할 파일로 공개하는 학술지 레코드의 필드입니다. 표명된 내용을 측정 결과로 오인하지 않도록 각 필드에 근거 유형을 표시합니다. 기계 판독용 사본: <a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>.
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">근거 유형</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="ko" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{RECORDS_KO.basis[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">필드</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>필드</th><th>유형</th><th>근거</th><th>출처</th><th>의미</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="ko" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{RECORDS_KO.source(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_KO[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">색인 파일 키</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          <span className="font-mono">/data/index/</span> 아래의 파일은 크기를 줄이기 위해 한두 글자의 키를 사용합니다. CSV 버전은 전체 열 이름을 사용합니다.
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>키</th><th>필드</th><th>비고</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_KO[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          <span className="font-mono">k</span>와 <span className="font-mono">v</span>를 지정하는 방법은 <Link href={L('/docs/provenance/')} className="tlink">출처 추적 및 검증</Link>을 참조하십시오.
        </p>
      </section>
    </div>
  )
}
