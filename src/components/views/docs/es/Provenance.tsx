import Link from 'next/link'
import { getAllRecords } from '@/lib/records-data'
import { toIndexRecord, freshnessOf, VERIFICATION, FRESHNESS, type Verification, type Freshness } from '@/lib/records'
import { PageHeader, SectionTitle, VerificationPill, FreshnessTag, fmt } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { RECORDS_ES } from '@/i18n/records-es'

export const meta = {
  title: 'Procedencia y verificación',
  description: 'Cómo asigna POSI los estados de verificación y actualidad, ordena sus fuentes, resuelve duplicados y señala las muestras pequeñas.',
}

const L = (p: string) => localizedHref('es', p)

const TIERS = [
  { name: 'Identificadores persistentes', body: 'ISSN, ISSN-L, prefijo DOI e identificador de fuente de OpenAlex. Se comprueban en el registro emisor antes de considerar verificado cualquier dato.' },
  { name: 'Metadatos de registros abiertos', body: 'Crossref, OpenAlex, DOAJ e ISSN Portal. Se toman tal cual y se indica el registro del que proceden.' },
  { name: 'Declaraciones de las editoriales', body: 'Frecuencia, modelo de revisión por pares, licencia y país según los indica la revista. Se registran como declarados, nunca como observados.' },
  { name: 'Valores calculados', body: 'Materias, calificaciones e indicadores de citas obtenidos por posi-engine conforme a una especificación con nombre y versión.' },
]

export function Page() {
  const all = getAllRecords()
  const idx = all.map(toIndexRecord)
  const byV = idx.reduce<Record<string, number>>((a, r) => { a[r.v] = (a[r.v] ?? 0) + 1; return a }, {})
  const byF = all.reduce<Record<string, number>>((a, j) => { const f = freshnessOf(j); a[f] = (a[f] ?? 0) + 1; return a }, {})

  return (
    <div className="space-y-16">
      <PageHeader locale="es" title="Procedencia y verificación" crumbs={[{ label: 'Documentación', href: L('/docs/') }, { label: 'Procedencia' }]}>
        <p>
          Cada registro indica en qué medida se ha confirmado y cuándo cambió por última vez. Los identificadores se comprueban antes que nada, las fuentes abiertas tienen prioridad y ningún valor asciende de estado solo porque parezca correcto.
        </p>
      </PageHeader>

      <section aria-labelledby="verification">
        <SectionTitle id="verification" aside={`${fmt(idx.length, 'es')} registros`}>Estados de verificación</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>Estado</th><th>Regla</th><th className="num">Registros</th></tr></thead>
            <tbody>
              {(Object.keys(VERIFICATION) as Verification[]).map(v => (
                <tr key={v}>
                  <td className="whitespace-nowrap"><VerificationPill v={v} locale="es" /></td>
                  <td className="text-[15px]">{RECORDS_ES.verification[v].rule}</td>
                  <td className="num">{fmt(byV[v] ?? 0, 'es')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          El estado describe la identidad del registro, no la calidad de la revista. Un registro Discovered marcado como «Pendiente de comprobar» puede describir una revista excelente; solo significa que POSI aún no ha confirmado el registro.
        </p>
      </section>

      <section aria-labelledby="freshness">
        <SectionTitle id="freshness">Actualidad</SectionTitle>
        <ul className="states">
          {(Object.keys(FRESHNESS) as Freshness[]).map(f => (
            <li key={f}>
              <div>
                <FreshnessTag f={f} locale="es" />
                <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{RECORDS_ES.freshness[f].rule}</p>
              </div>
              <b>{fmt(byF[f] ?? 0, 'es')}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
          Los registros de revistas utilizan un intervalo de 6 a 12 meses. La actualidad se calcula comparando la fecha de actualización de cada registro con la fecha de corte de los datos; nunca se presupone.
        </p>
      </section>

      <section aria-labelledby="order">
        <SectionTitle id="order">Orden de las fuentes</SectionTitle>
        <ol className="lines">
          {TIERS.map(t => (
            <li key={t.name}>
              <h3 className="h3">{t.name}</h3>
              <p className="mt-1" style={{ color: 'var(--muted)' }}>{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px]">El tipo de base de cada campo figura en el <Link href={L('/docs/schema/')} className="tlink">esquema de los registros</Link>.</p>
      </section>

      <section aria-labelledby="dedup" className="doc">
        <h2 id="dedup" style={{ marginTop: 0 }}>Duplicados e identidad</h2>
        <p>
          Los registros se fusionan por identificadores, en este orden: ISSN-L, par canónico de ISSN e identificador de fuente de OpenAlex. La similitud del título, por sí sola, nunca fusiona dos registros. Todos los posibles duplicados detectados durante la migración de identidades se resolvieron mediante una consulta en tiempo real: 166 grupos fusionados, 5 confirmados como distintos y ninguno ambiguo. La auditoría está enlazada desde <Link href={L('/datasets/#audits')}>Conjuntos de datos</Link>.
        </p>
        <p>
          Los valores desconocidos siguen siendo desconocidos. Un ISSN, un año, una editorial o una licencia que no se encontró se almacena como null y se muestra como «Sin registrar»; nunca se completa con una suposición.
        </p>

        <h2>Muestras pequeñas</h2>
        <p>
          Los indicadores de citas calculados a partir de muy pocos documentos se señalan en todas las páginas de registros: con menos de 5 documentos son <em>orientativos</em>; con 5 a 19, corresponden a una <em>muestra limitada</em>. Estas indicaciones acompañan a la cifra, de modo que un valor basado en tres artículos nunca se lea como si procediera de trescientos.
        </p>

        <h2>Lo declarado y lo observado</h2>
        <p>
          Lo que una revista dice de sí misma (modelo de revisión por pares, frecuencia, licencia) se mantiene separado de lo que POSI o un registro ha observado (artículos registrados, inclusión en DOAJ, país del ISSN). Las páginas de registros lo muestran en secciones distintas, de modo que una declaración nunca se presente como una medición.
        </p>
      </section>
    </div>
  )
}
