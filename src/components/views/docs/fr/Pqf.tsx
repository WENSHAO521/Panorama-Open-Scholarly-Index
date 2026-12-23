import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/fr/terms'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF : admissibilité à la Collection principale',
  description: 'Le POSI Quality Framework (PQF) décide de l’admissibilité à la Collection principale : un score de 0 à 100 et un statut (Admissible, Examen requis, Preuves insuffisantes ou Non admissible). Le PQF n’est pas un classement.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="PQF : admissibilité à la Collection principale" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Méthodologie', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          Le POSI Quality Framework répond à une seule question : la revue peut-elle entrer ou rester dans la Collection principale ?
        </p>
      </PageHeader>

      <div className="doc">
        <p>
          <strong>Le PQF est une évaluation de l’admissibilité et de la qualité. Il n’est pas un indicateur de classement par citations et ne détermine ni le quartile de citations ni la POSI Zone.</strong>
        </p>
        <h2 id="score">Score</h2>
        <p>Six facteurs, 100 points au total. Chaque critère est rempli ou non, d’après des preuves publiées.</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>Facteur</th><th className="num">Points</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts], i) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{PQF_FACTORS[i]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">Statut</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>Score PQF</th><th>Statut</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">Utilisation</h2>
        <ul>
          <li>Le PQF n’est jamais utilisé pour classer les revues, attribuer des quartiles de citations ou des POSI Zones, ni pour conclure à une influence scientifique.</li>
          <li>Il peut servir de filtre, par exemple PQF ≥ 70, mais jamais d’ordre de tri par défaut.</li>
          <li>Les notes en lettres conservées dans d’anciennes notices PQF ne sont pas publiées.</li>
        </ul>
        <p>
          Admission, réexamen et recours : <Link href={L('/editorial-policy/#certification')}>politique éditoriale</Link>. Rapport du PQF avec l’AJR et le Classement par citations : <Link href={L('/methodology/#architecture')}>méthodologie</Link>.
        </p>
      </div>
    </div>
  )
}
