import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E : notation des revues en début de parcours',
  description: 'AJR-E note les revues de 12 à 59 mois après leur première publication selon sept dimensions fondées sur des preuves, sous la forme d’un score AJR (0–100) et d’une note AJR (de A+ à D).',
}

const L = (p: string) => localizedHref('fr', p)

const DIMENSION_NAMES = ['Gouvernance éditoriale et évaluation par les pairs', 'Intégrité de la recherche et éthique de la publication', 'Métadonnées et infrastructure numérique de publication', 'Régularité de publication et antécédents d’activité', 'Indicateurs de qualité de la production scientifique', 'Portée scientifique et concentration', 'Ouverture, données et transparence']

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="AJR-E : notation des revues en début de parcours" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">
          Pour les revues de 12 à 59 mois après leur première publication (<code>AJR-E-1.2</code> depuis la nouvelle notation d’octobre 2026 ; <code>AJR-E-1.1</code> auparavant).
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="dimensions">Dimensions</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>Dimension</th><th className="num">Points</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p], i) => <tr key={d}><td>{DIMENSION_NAMES[i]}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          Un score est publié lorsque la couverture des preuves est suffisante : à partir de 80 %, il est officiel ; à partir de 60 %, provisoire (affiché et signalé comme tel). En dessous, ou si l’échantillon d’articles est trop réduit, la revue n’est pas notée et le motif est indiqué. Les scores sont calculés uniquement à partir de preuves ; aucun n’est fixé manuellement.
        </p>
        <AjrCommon locale="fr" />
        <p><Link href={L('/ratings/mature/')}>AJR-M</Link> s’applique à partir de 60 mois.</p>
      </div>
    </div>
  )
}
