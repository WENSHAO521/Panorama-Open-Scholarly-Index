import Link from 'next/link'
import { JOURNAL_FIELDS, INDEX_KEYS, BASIS, type Basis } from '@/lib/schema'
import { PageHeader, SectionTitle, BasisTag } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import { localizedHref } from '@/i18n/alternates'
import { FIELD_DESCRIPTION_FR, INDEX_NOTE_FR, RECORDS_FR } from '@/i18n/records-fr'

export const meta = {
  title: 'Schéma des notices',
  description: 'Tous les champs d’une notice de revue de POSI : type, base de provenance, source et signification, ainsi que les clés abrégées des fichiers d’index.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div className="space-y-12">
      <PageHeader locale="fr" title="Schéma des notices" crumbs={[{ label: 'Documentation', href: L('/docs/') }, { label: 'Schéma des notices' }]}>
        <p className="max-w-[65ch]">
          Champs d’une notice de revue, tels qu’ils sont publiés dans <span className="font-mono">/data/journal/&#123;code&#125;.json</span> et dans les fragments Discovered. Chaque champ indique sa base, afin que les déclarations ne soient jamais confondues avec des mesures. Copie lisible par machine : <a href={dataUrl('meta/schema.json')} className="tlink font-mono">{dataUrl('meta/schema.json')}</a>.
        </p>
      </PageHeader>

      <section aria-labelledby="basis">
        <SectionTitle id="basis">Base de provenance</SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {(Object.keys(BASIS) as Basis[]).map(b => (
            <div key={b} className="flex gap-3">
              <dt className="shrink-0 pt-0.5"><BasisTag b={b} locale="fr" /></dt>
              <dd className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{RECORDS_FR.basis[b].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fields">
        <SectionTitle id="fields">Champs</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger min-w-[760px]">
            <thead><tr><th>Champ</th><th>Type</th><th>Base</th><th>Source</th><th>Signification</th></tr></thead>
            <tbody>
              {JOURNAL_FIELDS.map(f => (
                <tr key={f.key}>
                  <td className="font-mono text-[14px] whitespace-nowrap">{f.key}</td>
                  <td className="font-mono text-[13px] min-w-[170px] max-w-[240px]" style={{ color: 'var(--muted)' }}>{f.type}</td>
                  <td><BasisTag b={f.basis} locale="fr" /></td>
                  <td className="text-[14px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>{RECORDS_FR.source(f.source)}</td>
                  <td className="text-[15px]">{FIELD_DESCRIPTION_FR[f.key] ?? f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="index-keys">
        <SectionTitle id="index-keys">Clés des fichiers d’index</SectionTitle>
        <p className="text-[15px] mb-4 max-w-[65ch]" style={{ color: 'var(--muted)' }}>
          Les fichiers de <span className="font-mono">/data/index/</span> utilisent des clés d’une lettre afin de réduire leur taille. Les versions CSV utilisent des noms de colonnes complets.
        </p>
        <div className="ledger-scroll max-w-[760px]">
          <table className="ledger">
            <thead><tr><th>Clé</th><th>Champ</th><th>Remarque</th></tr></thead>
            <tbody>
              {INDEX_KEYS.map(k => (
                <tr key={k.key}>
                  <td className="font-mono">{k.key}</td>
                  <td className="font-mono text-[14px]">{k.field}</td>
                  <td className="text-[14px]" style={{ color: 'var(--muted)' }}>{INDEX_NOTE_FR[k.key] ?? k.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          Voir dans <Link href={L('/docs/provenance/')} className="tlink">Provenance et vérification</Link> comment <span className="font-mono">k</span> et <span className="font-mono">v</span> sont attribués.
        </p>
      </section>
    </div>
  )
}
