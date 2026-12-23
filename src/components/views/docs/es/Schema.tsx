import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { FIELD_DESCRIPTION_ES, INDEX_NOTE_ES, RECORDS_ES } from '@/i18n/records-es'

export const meta = {
  title: 'Esquema de los registros',
  description: 'Todos los campos de un registro de revista de POSI: tipo, base de procedencia, fuente y significado, además de las claves abreviadas de los archivos de índice.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="es" title="Esquema de los registros" crumbs={[{ label: 'Documentación', href: L('/docs/') }, { label: 'Esquema de los registros' }]}>
        <p className="max-w-[65ch]">
          Campos de un registro de revista, tal como se publican en <span className="font-mono">/data/journal/&#123;code&#125;.json</span> y en los fragmentos Discovered. Cada campo indica su base para que las declaraciones nunca se confundan con mediciones. Copia legible por máquina: <a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>.
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">Base de procedencia</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="es" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{RECORDS_ES.basis[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">Campos</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>Campo</th><th>Tipo</th><th>Base</th><th>Fuente</th><th>Significado</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="es" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{RECORDS_ES.source(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_ES[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">Claves de los archivos de índice</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          Los archivos de <span className="font-mono">/data/index/</span> utilizan claves de una letra para reducir su tamaño. Las versiones CSV utilizan nombres de columna completos.
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>Clave</th><th>Campo</th><th>Nota</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_ES[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          Consulte en <Link href={L('/docs/provenance/')} className="tlink">Procedencia y verificación</Link> cómo se asignan <span className="font-mono">k</span> y <span className="font-mono">v</span>.
        </p>
      </section>
    </div>
  )
}
