import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

const L = (p: string) => localizedHref('fr', p)

export function Page({ core, psg }: Data) {
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">Services</h2>
        <p>POSI propose les services suivants, tous accessibles gratuitement et sans inscription :</p>
        <ul>
          <li><Link href={L('/publications/')}>Recherche de publications</Link> portant sur plus de 300 millions de travaux, avec export de citations et liens vers les versions en libre accès.</li>
          <li>Un <Link href={L('/journals/')}>répertoire des revues</Link> comprenant toutes les revues indexées. Chaque revue dispose d’une notice présentant ses identifiants, sa production et ses citations annuelles, sa classification thématique, ses thèmes de recherche et son classement.</li>
          <li>La <Link href={L('/core-collection/')}>Collection principale</Link>, composée des revues ayant demandé la certification et satisfait à l’évaluation éditoriale.</li>
          <li>Le <Link href={L('/rankings/')}>Classement des revues par citations</Link>, établi selon le PNCI au sein des catégories thématiques, avec rang par citations, percentile, quartile de citations (C-Q1 à C-Q4) et POSI Zone.</li>
          <li>Des <Link href={L('/certificate/')}>certificats d’indexation</Link> délivrés aux auteurs et vérifiables par toute personne.</li>
          <li>Le <Link href={L('/datasets/')}>téléchargement des données</Link> du répertoire des revues, des classements et des notices de revues.</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">Périmètre de la couverture</h2>
        <p>
          POSI indexe des revues, et non des soumissions individuelles. Une revue est incluse lorsqu’elle possède un ISSN et qu’elle est enregistrée auprès de Crossref ou décrite dans OpenAlex. Toutes les revues indexées figurent dans le répertoire des revues ; celles dont les données de citations satisfont aux exigences minimales sont également incluses dans le Classement par citations. La Collection principale constitue un niveau distinct, dans lequel une revue n’est admise que sur demande de certification. Les règles applicables sont énoncées dans la <Link href={L('/editorial-policy/')}>politique éditoriale</Link>.
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">Sources de données et calendrier de mise à jour</h2>
        <p>
          Les métadonnées des revues proviennent de Crossref et d’OpenAlex et sont actualisées chaque jour. La recherche de publications s’appuie en outre sur DataCite et Zenodo. Le Classement par citations est publié chaque année en décembre, et les notes AJR des revues de la Collection principale sont revues chaque mois. Tous deux sont établis selon une méthode versionnée, documentée dans la <Link href={L('/methodology/')}>méthodologie</Link>.
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">Indépendance et intégrité</h2>
        <p>
          POSI est indépendant de Web of Science, de Scopus et du DOAJ. L’inclusion dans ces services ou dans d’autres n’a aucune incidence sur l’inclusion dans POSI, sur l’admission à la Collection principale ni sur les scores ou classements. Les classements sont produits par un code de calcul versionné, et aucun éditeur, rédacteur, financeur ou membre du personnel ne peut modifier manuellement un résultat publié.
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">Conflit d’intérêts</h2>
        <p>
          Panorama Scholarly Group Ltd. publie POSI et est également éditeur de revues scientifiques. Sur les {core} revues de la Collection principale, {psg} sont publiées par Panorama Scholarly Group. Ces revues sont évaluées selon les mêmes critères que toutes les autres. Les utilisateurs sont invités à tenir compte de ce lien. Les revues concernées sont énumérées dans la <Link href={L('/coi/')}>déclaration de conflit d’intérêts</Link>.
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">Licences</h2>
        <p>
          POSI est un projet à code source ouvert. Les données de POSI sont publiées sous licence CC BY 4.0 et ses logiciels sous licence MIT. Les métadonnées de tiers restent soumises à leur licence d’origine : les données d’OpenAlex sont publiées sous CC0 et les métadonnées de Crossref sont fournies sans restriction.
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">Éditeur et contact</h2>
        <address className="not-italic mt-3" lang="en">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>
          Les demandes font l’objet d’un accusé de réception sous deux à trois jours ouvrables. Les examens de certification sont achevés sous dix à vingt jours ouvrables. L’objet à indiquer pour chaque type de demande est précisé sur la page de <Link href={L('/contact/')}>contact</Link>.
        </p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">Usage approprié</h2>
        <p>
          Les classements de revues évaluent des revues ; ils ne mesurent pas la qualité d’articles ou de chercheurs particuliers et ne doivent pas servir de seul fondement aux décisions de recrutement, de promotion ou de financement. Des recommandations complémentaires figurent dans <Link href={L('/responsible-use/')}>usage responsable</Link>.
        </p>
      </section>
    </div>
  )
}
