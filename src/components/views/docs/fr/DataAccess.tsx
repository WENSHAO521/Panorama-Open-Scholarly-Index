import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Sources de données et accès',
  description: 'Provenance des données de POSI, fréquence de leur mise à jour et modalités de téléchargement et de réutilisation.',
}

const L = (p: string) => localizedHref('fr', p)

const SOURCES = [
  ['Crossref', 'Liste des revues, ISSN, nombre de DOI, métadonnées d’articles, citations par document pour le PNCI et le PCS, contrôle des certificats', 'Chaque jour'],
  ['OpenAlex', 'Profils de revues, thèmes, production et citations par année, indice h, statut de libre accès et DOAJ, recherche de publications', 'Chaque jour ; recherche en temps réel'],
  ['DataCite', 'Notices intégrées à la recherche de publications ; articles de revues dont les DOI sont enregistrés auprès de DataCite (Zenodo compris), dans leurs listes de publications et, lorsque Crossref ne contient aucun de leurs travaux, pour les données d’articles de l’AJR et le PCS ; pages de publications lorsqu’OpenAlex ne peut pas répondre', 'Recherche et listes en temps réel ; AJR et PCS à chaque exécution'],
  ['Zenodo', 'Notices intégrées à la recherche de publications ; notices Zenodo, avec fichiers et licences, sur les pages de publications lorsque les sources ci-dessus ne peuvent pas répondre', 'En temps réel'],
  ['Sites web des revues', 'Preuves pour l’AJR : politiques de gouvernance éditoriale, d’évaluation par les pairs, d’intégrité de la recherche et de transparence', 'Chaque mois, Collection principale'],
  ['Équipe éditoriale de POSI', 'Notices de la Collection principale, évaluations PQF, classifications confirmées, décisions de certification', 'À chaque décision'],
]

const FORMATS = [
  ['Répertoire des revues', 'CSV par catégorie thématique', <Link key="j" href={L('/journals/')}>Revues</Link>],
  ['Classement par citations', 'CSV et JSON par catégorie PSC', <Link key="r" href={L('/rankings/')}>Classements</Link>],
  ['Notices de revues', 'JSON par notice', <Link key="d" href={L('/datasets/')}>Téléchargement des données</Link>],
  ['Résultats de la recherche de publications', 'CSV, BibTeX et RIS', <Link key="p" href={L('/publications/')}>Publications</Link>],
  ['Instantanés complets des données', 'JSON, versionné', <Link key="s" href={L('/datasets/')}>Téléchargement des données</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Sources de données et accès" crumbs={[{ label: 'Documentation', href: L('/docs/') }, { label: 'Sources de données et accès' }]}>
        <p className="max-w-[68ch]">
          Provenance des données de POSI, fréquence de leur évolution et modalités de téléchargement et de réutilisation.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="sources">
          <h2 id="sources">Sources</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Source</th><th>Utilisation</th><th>Mise à jour</th></tr></thead>
              <tbody>
                {SOURCES.map(([s, u, f]) => (
                  <tr key={s}><td className="font-medium whitespace-nowrap">{s}</td><td className="text-[15px]">{u}</td><td className="text-[15px] min-w-[130px]">{f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Chaque valeur d’une notice indique sa source. Les valeurs des registres sont affichées telles que ceux-ci les fournissent ; les déclarations des éditeurs sont signalées comme déclarées. Voir <Link href={L('/docs/provenance/')}>provenance et vérification</Link>.
          </p>
        </section>

        <section aria-labelledby="formats">
          <h2 id="formats">Téléchargements</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Données</th><th>Format</th><th>Emplacement</th></tr></thead>
              <tbody>
                {FORMATS.map(([d, f, w]) => (
                  <tr key={d as string}><td className="font-medium whitespace-nowrap">{d}</td><td className="text-[15px]">{f}</td><td className="text-[15px]">{w}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            La définition des champs figure dans le <Link href={L('/docs/schema/')}>schéma des notices</Link>. Chaque téléchargement indique la version de la méthodologie et la date à partir desquelles il a été produit.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">Licence et attribution</h2>
          <p>
            Les données de POSI sont publiées sous CC BY 4.0. Elles doivent être citées ainsi : <em lang="en">Panorama Open Scholarly Index (POSI), Panorama Scholarly Group Ltd., accessed [date]</em>. Les métadonnées de tiers conservent leur licence d’origine : les données d’OpenAlex sont sous CC0 et les métadonnées de Crossref sont disponibles sans restriction.
          </p>
        </section>

        <section aria-labelledby="api">
          <h2 id="api">API pour développeurs</h2>
          <p>
            Il n’existe ni serveur de requêtes ni clé d’API. L’interface destinée aux développeurs est la couche de données statique et versionnée disponible à l’adresse <span className="font-mono text-[14px]">data.posi.panorama-sg.com</span>, décrite dans un <a href="/openapi.json">document OpenAPI 3.1</a> : commencez par <span className="font-mono text-[14px]">/current.json</span>, consultez dans le manifeste de l’instantané ou de la version la provenance et les versions de la méthodologie, vérifiez les fichiers à l’aide de <span className="font-mono text-[14px]">SHA256SUMS</span>, puis téléchargez des collections entières. Il n’y a ni filtrage, ni recherche, ni pagination côté serveur ; le filtrage s’effectue côté client. Un instantané daté n’est pas une version officielle : pour des travaux reproductibles, citez l’identifiant de version (par exemple POSI-R-2026.1). Les valeurs manquantes sont absentes ou nulles (null), jamais remplacées par des zéros.
          </p>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">Corrections</h2>
          <p>
            Les données des registres sont corrigées à la source : les éditeurs mettent à jour Crossref depuis leur compte de membre, et OpenAlex accepte les corrections au moyen de son formulaire d’assistance. POSI reprend la modification lors de la mise à jour quotidienne suivante. Pour les notices et classifications de POSI, écrivez à <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
