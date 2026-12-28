import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { formatMonth } from '@/i18n/format'
import { PQF_STATUS, ZONE_SHARE } from '@/i18n/pages/fr/terms'
import { AJR_RATING_SCALE, PQF_STATUS_BANDS, RANKING_THRESHOLDS, ajrRatingRange } from '@/lib/evaluation/rules'
import { RANKING_SNAPSHOT, RANKING_VERSION, PNCI_VERSION, ZONES_EDITION_VERSION, EVALUATION_EDITION_VERSION, getRankings } from '@/lib/rankings'

export const meta = {
  title: 'Méthodologie',
  description: 'Architecture d’évaluation des revues de POSI : admissibilité à la Collection principale selon le PQF, notes AJR du cycle de vie, indicateurs de citations PCI, PNCI et PCS, et Classement par citations fondé sur le PNCI, avec quartiles de citations et POSI Zones.',
}

const L = (p: string) => localizedHref('fr', p)

const CONTENTS: [string, string][] = [
  ['architecture', 'Architecture d’évaluation de POSI'],
  ['pqf', 'Admissibilité à la Collection principale — PQF'],
  ['ajr', 'Évaluation du cycle de vie des revues — AJR'],
  ['indicators', 'Indicateurs de citations'],
  ['ranking', 'Méthode du Classement par citations'],
  ['percentiles', 'Percentiles de citations'],
  ['quartiles', 'Quartiles de citations'],
  ['zones', 'POSI Zone'],
  ['minimum', 'Exigences minimales de données'],
  ['ties', 'Ex æquo'],
  ['provisional', 'Classements provisoires'],
  ['subjects', 'Attribution des catégories'],
  ['snapshots', 'Instantanés du classement'],
  ['versions', 'Gestion des versions'],
  ['limitations', 'Limites'],
]

const ZONE_METHOD: Record<number, string> = { 1: 'Premiers 5 %', 2: 'Percentiles 5 à 20 à partir du premier rang', 3: 'Percentiles 20 à 50 à partir du premier rang', 4: '50 % inférieurs' }

export function Page() {
  const { year } = getRankings()
  const t = RANKING_THRESHOLDS
  return (
    <div>
      <PageHeader locale="fr" title="Méthodologie" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'À propos', href: L('/about/') }, { label: 'Méthodologie' }]}>
        <p className="max-w-[68ch]">
          Comment POSI évalue les revues : admissibilité à la Collection principale, notes du cycle de vie, indicateurs de citations et Classement par citations au sein de chaque catégorie thématique, avec ses quartiles et ses Zones. Les formules, les seuils et les versions sont publiés ici ; les pages des revues n’affichent que les résultats.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="fr" />

      <div className="doc">
        <section aria-labelledby="architecture">
          <h2 id="architecture">1. Architecture d’évaluation de POSI</h2>
          <p>
            POSI évalue les revues selon cinq niveaux indépendants (<code>{EVALUATION_EDITION_VERSION}</code>). Chacun répond à une question et possède son propre vocabulaire ; aucun n’alimente ni ne renomme un autre.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Niveau</th><th>Question</th><th>Résultat publié</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">PQF</td><td className="text-[15px]">La revue peut-elle entrer ou rester dans la Collection principale ?</td><td className="text-[15px]">Score de 0 à 100 et statut d’admissibilité</td></tr>
                <tr><td className="font-medium whitespace-nowrap">AJR</td><td className="text-[15px]">Quelle est la solidité du cycle de vie et du développement éditorial de la revue ?</td><td className="text-[15px]">Score AJR de 0 à 100 et note AJR de A+ à D</td></tr>
                <tr><td className="font-medium whitespace-nowrap">PCI, PNCI, PCS</td><td className="text-[15px]">Que montrent les données de citation ?</td><td className="text-[15px]">Indicateurs de citations</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Classement par citations</td><td className="text-[15px]">Quelle place la revue occupe-t-elle dans sa catégorie PSC ?</td><td className="text-[15px]">Rang de citations, percentile de citations et quartile de citations de C-Q1 à C-Q4, à partir du PNCI</td></tr>
                <tr><td className="font-medium whitespace-nowrap">POSI Zone</td><td className="text-[15px]">Regroupement sélectif, par POSI, du même classement</td><td className="text-[15px]">De Zone 1 à Zone 4, à partir du même percentile</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Le PQF n’est pas un classement. L’AJR n’est pas un quartile. Le PCS ne détermine aucun rang. Le PNCI est l’indicateur des classements thématiques officiels ; le quartile de citations est le regroupement usuel de son percentile en tranches de 25 points, et la POSI Zone, un regroupement sélectif du même percentile. Q1–Q4 sont réservés au quartile de citations, affiché sous la forme C-Q1 à C-Q4.
          </p>
        </section>

        <section aria-labelledby="pqf">
          <h2 id="pqf">2. Admissibilité à la Collection principale — PQF</h2>
          <p>
            Le POSI Quality Framework note six facteurs sur 100 points (transparence, qualité des métadonnées, gouvernance éditoriale, visibilité technique, visibilité des citations et intégrité de la recherche ; voir la <Link href={L('/pqf/')}>page du PQF</Link> et la <Link href={L('/editorial-policy/#certification')}>politique éditoriale</Link>). Son résultat est un statut d’admissibilité :
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Score PQF</th><th>Statut</th></tr></thead>
              <tbody>
                {PQF_STATUS_BANDS.map(([s, min], i) => (
                  <tr key={s}><td className="font-mono text-[14px] whitespace-nowrap">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <strong>Le PQF est une évaluation de l’admissibilité et de la qualité. Il n’est pas un indicateur de classement par citations et ne détermine ni le quartile de citations ni la POSI Zone.</strong> Le PQF peut servir de filtre (par exemple, PQF ≥ 70), mais jamais de critère de tri des revues.
          </p>
        </section>

        <section aria-labelledby="ajr">
          <h2 id="ajr">3. Évaluation du cycle de vie des revues — AJR</h2>
          <p>
            L’AJR évalue une revue selon l’étape de son cycle de vie, comptée en mois depuis sa première publication. Il est publié uniquement pour les revues de la Collection principale ; les autres n’affichent pas d’AJR.
          </p>
          <ul>
            <li><strong>Observation</strong>, de 0 à 11 mois : trop tôt pour une note ; aucun score.</li>
            <li><strong>AJR-E</strong> (notation des revues en phase initiale), de 12 à 59 mois.</li>
            <li><strong>AJR-M</strong> (notation des revues établies), 60 mois ou plus.</li>
          </ul>
          <p>Chaque modèle fournit un score AJR de 0 à 100 et une note AJR :</p>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>Score AJR</th><th>Note AJR</th></tr></thead>
              <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            <strong>Les notes AJR sont des notes absolues du cycle de vie. Elles ne sont pas des quartiles de citations et ne doivent pas être interprétées comme des rangs relatifs au sein d’une matière.</strong> La note découle uniquement du score. Les anciens quartiles E-Q et M-Q ont été retirés et ne sont jamais convertis en notes. Voir les <Link href={L('/ratings/')}>notes AJR</Link>.
          </p>
        </section>

        <section aria-labelledby="indicators">
          <h2 id="indicators">4. Indicateurs de citations</h2>
          <h3 id="pci">PCI — POSI Citation Impact</h3>
          <p>
            Indicateur de la performance de citation de la source : citations par document reçues par les documents citables d’une revue sur une fenêtre de publication de deux ans, d’après OpenAlex (<code>PCI-1.0</code>). Le PCI n’est pas normalisé par domaine et n’est pas comparé d’un domaine à l’autre. C’est un indicateur de la Collection principale : il est fourni uniquement pour les revues de cette collection, et les revues indexées n’en ont pas.
          </p>
          <h3 id="pnci">PNCI — POSI Normalized Citation Indicator</h3>
          <p>
            Indicateur principal de classement. Les citations de chaque document admissible sont divisées par les citations attendues de documents comparables :
          </p>
          <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
          <ul>
            <li><em>C<sub>i</sub></em> : citations du document <em>i</em> ; <em>n</em> : documents admissibles de la revue.</li>
            <li><em>E</em> : moyenne des citations de tous les documents admissibles du même domaine PSC, de la même année de publication et du même type de document. Lorsque ce groupe compte moins de 50 documents, seuls le domaine et l’année de publication sont retenus.</li>
            <li>1.00 est la moyenne du groupe de comparaison ; une valeur supérieure à 1 se situe au-dessus, une valeur inférieure à 1, au-dessous.</li>
            <li>Documents : les documents citables des quatre années complètes précédant l’année de l’indicateur, avec le nombre de citations de Crossref (<code>{PNCI_VERSION}</code>).</li>
          </ul>
          <h3 id="pcs">PCS — POSI Citation Score</h3>
          <p>
            Indicateur de citations complémentaire et indépendant : moyenne des citations dans Crossref des documents citables d’une revue pour les quatre années complètes précédant l’année de l’indicateur (pour {year} : de {year - 4} à {year - 1}), <code>PCS-1.0</code>. Pour une revue sans publication dans Crossref (ses DOI sont enregistrés auprès de DataCite, comme ceux des revues hébergées sur Zenodo), il est calculé à partir des notices et des citations de DataCite ; son PCS mentionne cette source et n’est pas directement comparable à un PCS fondé sur Crossref. Si une revue enregistre une partie de ses articles auprès de Crossref et une autre auprès de DataCite, les deux sont comptées, chaque article une seule fois. <strong>Le PCS est un indicateur de citations complémentaire et ne détermine ni le rang de citations, ni le percentile de citations, ni le quartile de citations, ni la POSI Zone officiels de POSI.</strong>
          </p>
          <p>
            Le PCI, le PNCI et le PCS sont affichés côte à côte et ne sont jamais moyennés. Le nombre total de citations est descriptif et ne détermine jamais un rang. Chaque indicateur est présenté en détail à la page des <Link href={L('/pci/')}>indicateurs de citations</Link>.
          </p>
        </section>

        <section aria-labelledby="ranking">
          <h2 id="ranking">5. Méthode du Classement par citations</h2>
          <p>
            <strong>Les quartiles de citations et les POSI Zones sont fondés sur les percentiles de PNCI au sein des catégories PSC admissibles.</strong>
          </p>
          <ol>
            <li>Le groupe comprend les revues d’une même catégorie PSC qui satisfont aux exigences minimales de données (§ 9). Les catégories ne sont jamais combinées.</li>
            <li>Les revues sont ordonnées par PNCI décroissant, d’après les valeurs non arrondies.</li>
            <li>Le rang de citations est la position dans cet ordre ; les revues ex æquo le partagent (§ 10).</li>
          </ol>
        </section>

        <section aria-labelledby="percentiles">
          <h2 id="percentiles">6. Percentiles de citations</h2>
          <p>
            Pour un groupe de revues ex æquo occupant les rangs <em>r</em><sub>start</sub> à <em>r</em><sub>end</sub> dans un ensemble de <em>N</em> :
          </p>
          <p className="formula">r<sub>mid</sub> = (r<sub>start</sub> + r<sub>end</sub>) / 2 &nbsp;&nbsp; percentile = 100 × (N − r<sub>mid</sub> + 0.5) / N</p>
          <p>Les percentiles sont conservés avec toute leur précision, limités à l’intervalle 0–100 et affichés avec une décimale.</p>
        </section>

        <section aria-labelledby="quartiles">
          <h2 id="quartiles">7. Quartiles de citations</h2>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>Percentile</th><th>Quartile de citations</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ 75</td><td>C-Q1</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 50, &lt; 75</td><td>C-Q2</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 25, &lt; 50</td><td>C-Q3</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; 25</td><td>C-Q4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Le C signifie « citations », afin que les quartiles de POSI ne soient pas confondus avec ceux d’autres services. Les quartiles suivent le percentile et ne contiennent donc pas toujours exactement 25 % d’une catégorie.
          </p>
        </section>

        <section aria-labelledby="zones">
          <h2 id="zones">8. POSI Zone</h2>
          <p>Les POSI Zones utilisent le même percentile, compté à partir du premier rang du classement :</p>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <thead><tr><th>Percentile</th><th>Zone</th><th>Part du classement</th></tr></thead>
              <tbody>
                {([[1, '≥ 95'], [2, '≥ 80, < 95'], [3, '≥ 50, < 80'], [4, '< 50']] as const).map(([z, p]) => (
                  <tr key={z}><td className="font-mono text-[14px]">{p}</td><td className="font-medium">Zone {z} · {ZONE_SHARE[z]}</td><td className="text-[15px]">{ZONE_METHOD[z]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Les Zones sont indépendantes du quartile : une revue C-Q1 peut se trouver en Zone 1, 2 ou 3. Les Zones officielles exigent une catégorie d’au moins {t.categoryOfficialZone} revues classées (§ 9). Règle <code>{ZONES_EDITION_VERSION}</code> ; l’essai antérieur fondé sur le PCS (<code>POSI-ZONES-1.0</code>) a été retiré.
          </p>
        </section>

        <section aria-labelledby="minimum">
          <h2 id="minimum">9. Exigences minimales de données</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Exigence</th><th>Officiel</th><th>Dans le cas contraire</th></tr></thead>
              <tbody>
                <tr><td>Documents citables admissibles</td><td className="text-[15px]">{t.officialItems} ou plus, sur au moins {t.officialPublicationYears} années de publication</td><td className="text-[15px]">{t.provisionalItems}–{t.officialItems - 1} documents ou une seule année : provisoire. Moins de {t.provisionalItems} : données insuffisantes (période d’observation pour les revues de moins de 12 mois)</td></tr>
                <tr><td>Couverture des citations</td><td className="text-[15px]">Données de citation obtenues pour au moins {t.minCoverage * 100} % des documents admissibles</td><td className="text-[15px]">Couverture des citations incomplète : pas de classement</td></tr>
                <tr><td>Catégorie PSC</td><td className="text-[15px]">De confiance élevée ou confirmée par un rédacteur, non multidisciplinaire</td><td className="text-[15px]">Le PNCI est affiché, sans classement</td></tr>
              </tbody>
            </table>
          </div>
          <p>Ce qu’une catégorie publie dépend de son nombre de revues classées, <em>N</em> :</p>
          <div className="ledger-scroll max-w-[620px]">
            <table className="ledger">
              <thead><tr><th>N</th><th>Rang, percentile, quartile de citations</th><th>POSI Zone</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ {t.categoryOfficialZone}</td><td>Oui</td><td>Officielle</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryProvisionalZone}–{t.categoryOfficialZone - 1}</td><td>Oui</td><td>Provisoire</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryQuartile}–{t.categoryProvisionalZone - 1}</td><td>Oui</td><td>Aucune</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; {t.categoryQuartile}</td><td>Non (PNCI seul) : catégorie trop petite</td><td>Aucune</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            L’ancienneté d’une revue ne détermine pas son Classement par citations : une revue récente est classée dès qu’elle satisfait à ces exigences, et l’étape de son cycle de vie est affichée à côté.
          </p>
        </section>

        <section aria-labelledby="ties">
          <h2 id="ties">10. Ex æquo</h2>
          <p>
            Les revues de même PNCI partagent le même rang (1, 2, 2, 4) et le même percentile de rang moyen, donc le même quartile et la même Zone. Les ex æquo ne sont jamais départagés par le titre, l’ISSN, la date ou l’identifiant de la notice.
          </p>
        </section>

        <section aria-labelledby="provisional">
          <h2 id="provisional">11. Classements provisoires</h2>
          <p>
            Un classement provisoire ({t.provisionalItems}–{t.officialItems - 1} documents admissibles, ou documents d’une seule année de publication) comporte un rang, un percentile et un quartile portant la mention « Provisoire » (par exemple, Provisoire C-Q2), sans Zone. Les revues provisoires gardent leur place dans la catégorie ; les percentiles des revues officielles ne dépendent donc pas de l’affichage des premières.
          </p>
        </section>

        <section aria-labelledby="subjects">
          <h2 id="subjects">12. Attribution des catégories</h2>
          <p>
            Chaque revue reçoit une catégorie principale de la <Link href={L('/subjects/')}>Classification thématique de POSI</Link> (PSC), qui comprend 42 catégories réparties en six grands domaines. L’attribution est calculée à partir des thèmes OpenAlex de la revue au moyen d’une table de correspondance fixe.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Attribution</th><th>Règle</th><th>Classée</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">Confiance élevée</td><td className="text-[15px]">La catégorie principale réunit au moins 35 % du poids thématique de la revue et au moins 1,5 fois celui de la suivante, et la revue compte au moins 50 publications.</td><td>Oui</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Provisoire</td><td className="text-[15px]">Une catégorie se détache, mais avec moins de 50 publications ou sans écart net.</td><td>Non</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Multidisciplinaire</td><td className="text-[15px]">Aucune catégorie ni aucun grand domaine ne prédomine.</td><td>Non</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Non classée</td><td className="text-[15px]">Aucune donnée thématique.</td><td>Non</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La catégorie principale confirmée par un rédacteur prévaut. La confirmation consigne si la classification thématique est correcte ; elle ne déplace jamais une revue vers la catégorie où son quartile serait meilleur.
          </p>
        </section>

        <section aria-labelledby="snapshots">
          <h2 id="snapshots">13. Instantanés du classement</h2>
          <p>
            L’index des revues est établi à partir de Crossref et d’OpenAlex, fusionnés par ISSN, et mis à jour chaque jour. Les citations sont collectées par cycles ; à chaque cycle, le PCS et le PNCI de toutes les revues indexées sont calculés et une édition du Classement par citations est publiée avec la date de son instantané. Chaque rang indique l’instantané et le modèle dont il est issu ; une édition publiée n’est jamais recalculée ni remplacée. {RANKING_SNAPSHOT ? <>Instantané en vigueur : {formatMonth('fr', RANKING_SNAPSHOT)} ({RANKING_SNAPSHOT}).</> : <>La première édition de PNCI-1.0 n’a pas encore été publiée.</>}
          </p>
        </section>

        <section aria-labelledby="versions">
          <h2 id="versions">14. Gestion des versions</h2>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <tbody>
                {[
                  ['Architecture d’évaluation', EVALUATION_EDITION_VERSION],
                  ['Classement par citations', RANKING_VERSION],
                  ['PNCI', PNCI_VERSION],
                  ['POSI Zone', ZONES_EDITION_VERSION],
                  ['AJR', 'AJR-E-1.2, AJR-M-1.2 et couverture des preuves EC-1.1 depuis la nouvelle notation d’octobre 2026 (notes antérieures : AJR-E-1.1 ; aucune note AJR-M n’avait été publiée auparavant), échelle de notation AJR-RATING-1.0'],
                  ['PQF', 'PQF v1.0'],
                  ['PCI, PCS', 'PCI-1.0, PCS-1.0'],
                  ['Correspondance thématique', 'PSC-CROSSWALK-0.3'],
                ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="font-mono text-[14px]">{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p>
            Toute modification d’une formule ou d’un seuil constitue une nouvelle version, annoncée dans les <Link href={L('/announcements/')}>actualités</Link>. Retirés : les quartiles fondés sur le PCS (PCS-Q), les quartiles du cycle de vie (E-Q, M-Q) et le Citation Q fondé sur le PCI. Sur les sources et la vérification, voir <Link href={L('/docs/provenance/')}>provenance</Link>.
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2 id="limitations">15. Limites</h2>
          <ul>
            <li>Les indicateurs de citations mesurent la performance de citation, et non toutes les dimensions de la qualité scientifique.</li>
            <li>Les pratiques de citation varient selon les domaines.</li>
            <li>Le PNCI réduit les différences entre disciplines et les écarts de couverture des bases de données, mais ne peut les éliminer entièrement.</li>
            <li>Les estimations relatives aux revues récentes ou de petite taille peuvent être instables. POSI applique donc des exigences minimales d’échantillon, de couverture et de taille de la catégorie.</li>
            <li>Un classement décrit une revue à un instantané donné. Il n’évalue ni les articles ni les chercheurs pris individuellement ; voir <Link href={L('/responsible-use/')}>usage responsable</Link>.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
