import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/fr/terms'
import { PQF_STATUS_BANDS, type PqfStatus } from '@/lib/evaluation/rules'
import { PQF } from '../shared/EditorialPolicy'

export const meta = {
  title: 'Politique éditoriale',
  description: 'Comment les revues sont indexées dans POSI, comment la Collection principale est certifiée et comment la couverture est examinée, modifiée et contestée.',
}

const L = (p: string) => localizedHref('fr', p)

/** What each PQF factor assesses, by code. */
const FACTOR_BODY: Record<string, string> = {
  JTF: 'Gouvernance publiée, politiques éditoriales, frais à la charge des auteurs et consignes aux évaluateurs.',
  MQF: 'Identifiants d’articles, résumés, mots-clés et listes de références déposés auprès de Crossref.',
  EGF: 'Comité éditorial vérifiable, sa diversité géographique et l’indépendance des évaluateurs.',
  TDF: 'Métadonnées d’articles lisibles par machine, liens DOI fonctionnels et pages de la revue accessibles.',
  CVF: 'Données de citations visibles dans Crossref, OpenAlex et OpenCitations, avec listes de références ouvertes.',
  RIF: 'Politiques relatives aux rétractations, au contrôle de similitude, à la disponibilité des données, à l’éthique et à la qualité d’auteur.',
}

// Status bands from the central evaluation module (POSI-EVAL-1.0 § 2).
const OUTCOME_RESULT: Record<PqfStatus, string> = {
  eligible: 'Admise dans la Collection principale.',
  review_required: 'Examinée par l’équipe éditoriale avant décision.',
  insufficient_evidence: 'Non admise. La revue peut présenter une nouvelle demande une fois les preuves manquantes publiées.',
  not_eligible: 'Non admise.',
}

const OUTCOMES = PQF_STATUS_BANDS.map(([status, min], i) => [
  PQF_STATUS[status],
  i === 0 ? `${min.toFixed(2)} ou plus` : min === 0 ? `Moins de ${PQF_STATUS_BANDS[i - 1][1]}` : `${min.toFixed(2)}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`,
  OUTCOME_RESULT[status],
])

const STATES = [
  ['Examen continu', 'Chaque revue de la Collection principale est contrôlée de nouveau selon les mêmes critères au moins une fois par an, ou plus tôt si une préoccupation est soulevée.'],
  ['Avertissement', 'Problème précis et non résolu, tel qu’une page de politique supprimée ou un comité éditorial qui ne peut plus être vérifié. Le problème est affiché sur la notice de la revue pendant que POSI demande à l’éditeur de répondre.'],
  ['Suspension', 'Avertissement non résolu dans les délais, ou constat relatif à l’intégrité des citations. Les indicateurs concernés ne sont plus affichés, avec mention du motif. La notice reste visible.'],
  ['Retrait volontaire', 'À la demande de l’éditeur, quel qu’en soit le motif. N’est pas assimilé à un constat relatif à l’intégrité.'],
  ['Cessation', 'La revue a cessé de paraître. La notice conserve la date de sa dernière publication.'],
  ['Radiation', 'Retrait définitif de la Collection principale après une suspension non résolue ou une atteinte grave et confirmée à l’intégrité. La notice en indique le motif.'],
  ['Réintégration', 'Une revue suspendue ou radiée qui résout le problème peut revenir en suivant la même évaluation qu’une nouvelle demande.'],
]

const CONTENTS: [string, string][] = [
  ['tiers', 'Deux niveaux de couverture'],
  ['certification', 'Certification pour la Collection principale'],
  ['evidence', 'Règles relatives aux preuves'],
  ['review', 'Examen continu et évolutions de la couverture'],
  ['principles', 'Principes'],
  ['appeals', 'Corrections et recours'],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Politique éditoriale" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'À propos', href: L('/about/') }, { label: 'Politique éditoriale' }]}>
        <p className="max-w-[68ch]">
          Comment les revues entrent dans POSI, comment la Collection principale est certifiée et comment la couverture est examinée et modifiée.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="fr" />

      <div className="doc">
        <section aria-labelledby="tiers">
          <h2 id="tiers">1. Deux niveaux de couverture</h2>
          <h3>Indexée</h3>
          <p>
            Toute revue scientifique dotée d’un ISSN et enregistrée auprès de Crossref ou décrite par OpenAlex est indexée. Les revues indexées figurent dans le <Link href={L('/journals/')}>répertoire des revues</Link>, disposent d’une page de profil, peuvent entrer dans les <Link href={L('/rankings/')}>classements</Link>, et leurs publications peuvent faire l’objet de <Link href={L('/certificate/')}>certificats d’indexation</Link>. Les revues sans ISSN ne sont pas indexées ; les notices sont rapprochées uniquement par l’ISSN, jamais par le titre.
          </p>
          <h3>Collection principale</h3>
          <p>
            La <Link href={L('/core-collection/')}>Collection principale</Link> réunit les revues ayant demandé la certification et satisfait à l’évaluation éditoriale conforme au POSI Quality Framework (PQF). L’admission se fait uniquement sur demande. Les revues de la Collection principale sont signalées comme telles dans l’ensemble de POSI et sur les certificats.
          </p>
        </section>

        <section aria-labelledby="certification">
          <h2 id="certification">2. Certification pour la Collection principale</h2>
          <p>
            L’éditeur présente sa demande au moyen du <Link href={L('/certification/')}>formulaire de certification</Link>. La revue doit déjà être indexée. POSI évalue uniquement des preuves accessibles au public : le site web de la revue, ses métadonnées dans les registres et les métadonnées d’articles déposées. La décision est rendue sous dix à vingt jours ouvrables.
          </p>
          <h3>Critères d’évaluation</h3>
          <p>
            Le PQF évalue six facteurs sur un total de 100 points. Chaque critère d’un facteur est satisfait ou non, et les points sont attribués en proportion des critères satisfaits.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Facteur</th><th>Objet de l’évaluation</th><th className="num">Points</th></tr></thead>
              <tbody>
                {PQF.map((f, i) => (
                  <tr key={f.code}>
                    <td className="whitespace-nowrap"><span className="font-mono text-[14px] mr-2" style={{ color: 'var(--muted)' }}>{f.code}</span>{PQF_FACTORS[i]}</td>
                    <td className="text-[15px]">{FACTOR_BODY[f.code]}</td>
                    <td className="num">{f.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Résultats</h3>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Statut</th><th>Score PQF</th><th>Résultat</th></tr></thead>
              <tbody>
                {OUTCOMES.map(([s, r, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium">{s}</td><td className="whitespace-nowrap font-mono text-[14px]">{r}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le PQF est une évaluation de l’admissibilité et de la qualité. Il ne s’agit pas d’un indicateur de classement par citations, et il ne détermine ni le quartile de citations ni la POSI Zone. Le PQF décide uniquement de l’admission : il ne classe jamais les revues, et la note alphabétique conservée dans d’anciennes notices PQF n’est pas publiée. Le Classement par citations est calculé à partir du PNCI, comme décrit dans la <Link href={L('/methodology/#ranking')}>méthodologie</Link>.
          </p>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence">3. Règles relatives aux preuves</h2>
          <ul>
            <li>Les identifiants (ISSN, ISSN-L, préfixe DOI, identifiant OpenAlex) sont confirmés auprès du registre émetteur avant qu’une notice soit marquée comme vérifiée.</li>
            <li>Les métadonnées des registres sont enregistrées avec mention du registre dont elles proviennent.</li>
            <li>Les déclarations d’une revue, telles que le modèle d’évaluation par les pairs ou la périodicité, sont enregistrées comme déclarées, et non comme observées.</li>
            <li>Les valeurs calculées indiquent la version de la méthodologie qui les a produites.</li>
          </ul>
          <p>Le mode d’attribution de chaque statut est décrit dans <Link href={L('/docs/provenance/')}>provenance et vérification</Link>.</p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review">4. Examen continu et évolutions de la couverture</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <tbody>
                {STATES.map(([s, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium align-top">{s}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Les évolutions de la couverture sont annoncées dans les <Link href={L('/announcements/')}>actualités</Link>.</p>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles">5. Principes</h2>
          <ul>
            <li>Le modèle d’accès d’une revue et sa présence dans d’autres bases de données ne constituent jamais, à eux seuls, un motif d’inclusion, d’avertissement ou de retrait.</li>
            <li>Tout avertissement, toute suspension ou radiation mentionne les preuves sur lesquelles il ou elle repose.</li>
            <li>Les notices ne sont jamais supprimées sans avis. L’historique d’une notice reste public.</li>
            <li>Aucun score, rang ou quartile n’est jamais fixé ou modifié manuellement.</li>
            <li>Les revues publiées par Panorama Scholarly Group sont évaluées selon les mêmes critères. Voir la <Link href={L('/coi/')}>déclaration de conflit d’intérêts</Link>.</li>
          </ul>
        </section>

        <section aria-labelledby="appeals">
          <h2 id="appeals">6. Corrections et recours</h2>
          <p>
            Les éditeurs peuvent demander la correction d’une notice ou contester une décision de certification, un avertissement, une suspension ou une radiation en écrivant à <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>, pièces justificatives à l’appui. Les recours sont réexaminés au regard des critères publiés. Tant qu’aucun examinateur indépendant n’a été désigné, POSI statue lui-même et l’indique dans sa réponse. L’état du recours est affiché sur la notice pendant l’examen.
          </p>
        </section>
      </div>
    </div>
  )
}
