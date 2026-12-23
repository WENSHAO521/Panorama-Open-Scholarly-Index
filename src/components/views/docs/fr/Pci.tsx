import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Indicateurs de citations : PCI, PNCI et PCS',
  description: 'Analyse des citations de POSI : PCI (impact de citation de la source, revues de la Collection principale uniquement), PNCI (normalisé par domaine, année et type de document ; indicateur du Classement par citations officiel) et PCS (indicateur complémentaire fondé sur Crossref).',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Indicateurs de citations : PCI, PNCI et PCS" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Méthodologie', href: L('/methodology/') }, { label: 'Indicateurs de citations' }]}>
        <p className="max-w-[68ch]">
          Le PCI est l’une des composantes de l’analyse des citations de POSI. Le PNCI est l’indicateur normalisé utilisé pour le Classement par citations officiel de chaque catégorie thématique. Le PCS apporte un éclairage complémentaire et indépendant sur les citations.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="pci">PCI — POSI Citation Impact</h2>
        <p>
          Citations par document reçues par les documents citables d’une revue sur une fenêtre de publication de deux ans, d’après OpenAlex (<code>PCI-1.0</code> ; une variante sur cinq ans, PCI-5, est également calculée). Le PCI est l’indicateur de la performance de citation de la source. Il n’est pas normalisé par domaine ; il n’est donc pas comparé d’un domaine à l’autre et ne détermine aucun rang.
        </p>
        <p>
          Le PCI est un indicateur de la Collection principale : il est fourni uniquement pour les revues de cette collection. Les revues indexées n’ont pas de PCI ; leur performance de citation est indiquée par le PNCI et le PCS.
        </p>
        <h2 id="pnci">PNCI — POSI Normalized Citation Indicator</h2>
        <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
        <p>
          Les citations de chaque document admissible sont divisées par la moyenne des citations de tous les documents du même domaine PSC, de la même année de publication et du même type, puis la moyenne de ces rapports est calculée sur l’ensemble des documents de la revue. 1.00 est la moyenne du groupe de comparaison. Chaque document étant comparé à des documents similaires, une grande revue n’est pas mieux classée du fait de sa taille, et les documents anciens ne pèsent pas plus que les récents (<code>PNCI-1.0</code>).
        </p>
        <p>
          <strong>Les quartiles de citations et les POSI Zones sont fondés sur les percentiles de PNCI au sein des catégories PSC admissibles.</strong> Voir la <Link href={L('/methodology/#ranking')}>méthode de classement</Link>.
        </p>
        <h2 id="pcs">PCS — POSI Citation Score</h2>
        <p>
          Moyenne des citations dans Crossref des documents citables d’une revue pour les quatre années complètes précédant l’année de l’indicateur (<code>PCS-1.0</code>) : un éclairage sur la performance de citation indépendant d’OpenAlex.
        </p>
        <p>
          <strong>Le PCS est un indicateur de citations complémentaire et ne détermine ni le rang de citations, ni le percentile de citations, ni le quartile de citations, ni la POSI Zone officiels de POSI.</strong>
        </p>
        <h2 id="reading">Lecture conjointe des trois indicateurs</h2>
        <ul>
          <li>Les trois indicateurs sont affichés côte à côte ; ils ne sont jamais moyennés ni utilisés pour se corriger mutuellement.</li>
          <li>Le nombre total de citations est affiché à titre descriptif et ne détermine jamais un rang.</li>
          <li>Les indicateurs de citations mesurent la performance de citation, et non toutes les dimensions de la qualité scientifique.</li>
        </ul>
      </div>
    </div>
  )
}
