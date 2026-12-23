import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Usage responsable',
  description: 'Comment les classements de revues, la certification et les données de POSI doivent et ne doivent pas être utilisés.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Usage responsable" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'À propos', href: L('/about/') }, { label: 'Usage responsable' }]}>
        <p className="max-w-[68ch]">
          POSI suit les principes de la Déclaration de San Francisco sur l’évaluation de la recherche (DORA) et du Manifeste de Leiden : les indicateurs de revues décrivent des revues et ne doivent pas se substituer au jugement porté sur des articles ou des chercheurs particuliers.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">Usages appropriés</h2>
          <ul>
            <li>Trouver et identifier des revues, et vérifier leurs ISSN, leur éditeur, leur statut de libre accès et leurs enregistrements.</li>
            <li>Comparer la performance de citation de revues d’une même catégorie thématique au moyen du rang de PNCI dans la catégorie, du percentile, du quartile de citations et de la POSI Zone.</li>
            <li>Confirmer qu’une revue est indexée ou certifiée pour la Collection principale.</li>
            <li>Attester, au moyen d’un certificat d’indexation, qu’une publication figure dans une revue indexée.</li>
            <li>Mener des recherches sur l’édition scientifique à partir des données, sous licence CC BY 4.0.</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">Usages à éviter</h2>
          <ul>
            <li>Juger un article ou un chercheur particulier d’après le rang de la revue de publication.</li>
            <li>Fonder uniquement sur les classements de POSI des décisions de recrutement, de promotion, de titularisation ou de financement.</li>
            <li>Comparer des quartiles de citations, des Zones ou des scores de citations entre catégories thématiques, dont les pratiques de citation diffèrent.</li>
            <li>Considérer les quartiles de citations de POSI (C-Q1 à C-Q4) comme équivalents à ceux publiés par d’autres services.</li>
            <li>Interpréter un score PQF comme un classement, ou une note AJR (de A+ à D) comme un quartile.</li>
            <li>Considérer l’indexation comme une approbation de chaque article publié par une revue.</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">Limites connues</h2>
          <ul>
            <li>Le nombre de citations provient de Crossref et dépend de ce que déposent les éditeurs ; la couverture varie donc selon les éditeurs et les domaines.</li>
            <li>La classification thématique est calculée à partir des thèmes OpenAlex. Les revues sans matière clairement établie ne sont pas classées par catégorie.</li>
            <li>Les estimations de citations des revues récentes ou de petite taille peuvent être instables. POSI applique des exigences minimales d’échantillon, de couverture et de taille de la catégorie, et signale comme provisoires les classements qui n’y satisfont pas entièrement.</li>
            <li>Le PNCI réduit les différences entre disciplines et les écarts de couverture des bases de données, mais ne peut les éliminer ; les indicateurs de citations mesurent la performance de citation, et non toutes les dimensions de la qualité scientifique.</li>
            <li>Panorama Scholarly Group publie à la fois POSI et certaines des revues qui y figurent. Voir la <Link href={L('/coi/')}>déclaration de conflit d’intérêts</Link>.</li>
          </ul>
          <p>Le mode de calcul de chaque chiffre est exposé dans la <Link href={L('/methodology/')}>méthodologie</Link>.</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">Comment citer POSI</h2>
          <p className="formula" lang="en">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            En cas de réutilisation des données, il convient de citer également les sources d’origine indiquées dans chaque notice, telles que Crossref et OpenAlex. Les licences sont décrites dans <Link href={L('/docs/data/#license')}>sources de données et accès</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
