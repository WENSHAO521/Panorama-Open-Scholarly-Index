import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PosiGrades } from '@/components/PosiGrades'
import { ZONE_SHARE } from '@/i18n/pages/fr/terms'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: 'Comment lire les évaluations de POSI',
  description: 'Le badge des évaluations de POSI : niveau de la Collection principale, note AJR, quartile de citations et POSI Zone ; signification et mode d’attribution de chaque élément.',
}

const L = (p: string) => localizedHref('fr', p)

const PARTS: [string, string, string, React.ReactNode][] = [
  ['Niveau', 'Principale · Indexée', 'Les revues de la Collection principale ont demandé la certification et satisfait à l’évaluation éditoriale PQF. Toute autre revue enregistrée auprès de Crossref ou d’OpenAlex est « Indexée », y compris une revue anciennement certifiée jugée insuffisante lors d’un nouvel examen PQF.', <Link key="t" href={L('/editorial-policy/#certification')}>Politique éditoriale</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), 'Note absolue du cycle de vie, établie à partir de preuves publiées, pour les seules revues de la Collection principale. Il ne s’agit pas d’un quartile : de nombreuses revues peuvent avoir la même note.', <Link key="a" href={L('/ratings/')}>Notes AJR</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', 'Quartile de citations : le percentile de PNCI de la revue au sein de sa catégorie thématique PSC, en quatre tranches égales.', <Link key="q" href={L('/methodology/#quartiles')}>Quartiles de citations</Link>],
  ['Zone', Object.keys(ZONE_SHARE).join(' · '), `POSI Zone : lecture graduée du même percentile. ${Object.entries(ZONE_SHARE).map(([z, s]) => `Zone ${z} : ${s}`).join(' ; ')}.`, <Link key="z" href={L('/methodology/#zones')}>POSI Zones</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Comment lire les évaluations de POSI" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Méthodologie', href: L('/methodology/') }, { label: 'Évaluations de POSI' }]}>
        <p className="max-w-[68ch]">
          Chaque revue de POSI porte un même badge d’évaluations sur toutes les pages : le niveau de collection puis, lorsqu’ils ont été attribués, la note AJR (revues de la Collection principale uniquement), le quartile de citations et la POSI Zone.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">Exemples</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="core" ajr="A−" quartile="Q1" zone={1} locale="fr" />
            <span style={{ color: 'var(--muted)' }}>Revue certifiée, notée et classée</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" quartile="Q3" zone={3} locale="fr" />
            <span style={{ color: 'var(--muted)' }}>Indexée, classée, non notée</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" showEmpty locale="fr" />
            <span style={{ color: 'var(--muted)' }}>Indexée, pas encore classée</span>
          </div>
        </div>
        <h2 id="parts">Signification de chaque élément</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>Élément</th><th>Valeurs</th><th>Signification</th><th>Méthode</th></tr></thead>
            <tbody>
              {PARTS.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="Valeurs" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="Signification" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="Méthode" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Un élément non encore attribué est omis ou remplacé par un tiret. {!RANKING_AVAILABLE && 'La première édition du Classement par citations selon PNCI-1.0 sera calculée lors du prochain cycle de données ; d’ici là, aucune revue n’a de C-Q ni de Zone. '}Une valeur provisoire porte la mention « Provisoire ».
        </p>
        <h2 id="not">Ce que les évaluations de POSI ne sont pas</h2>
        <ul>
          <li>Elles ne sont pas des mentions de Web of Science ou de Scopus et sont indépendantes de l’un et de l’autre. POSI n’enregistre pas si une revue figure dans SCIE, SSCI, AHCI ou ESCI ; la page de chaque revue renvoie à la Master Journal List de Clarivate pour le vérifier. Pour Scopus, la page indique le statut de la revue selon la liste des sources Scopus publiée par Elsevier, avec la date de cette liste, et renvoie à la page Scopus de la revue. Pour PubMed, elle indique si la revue figure dans la liste de la NLM des revues citées dans PubMed et renvoie à sa notice du NLM Catalog, qui mentionne l’indexation dans MEDLINE.</li>
          <li>Elles décrivent des revues, et non des articles ou des chercheurs particuliers. Voir <Link href={L('/responsible-use/')}>usage responsable</Link>.</li>
          <li>Aucun éditeur, rédacteur ou financeur ne peut modifier manuellement une évaluation. Voir la <Link href={L('/editorial-policy/')}>politique éditoriale</Link>.</li>
        </ul>
      </div>
    </div>
  )
}
