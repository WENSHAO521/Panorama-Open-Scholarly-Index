import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import { AjrRatingScale } from '@/components/AjrRatingScale'

const L = (p: string) => localizedHref('fr', p)

export function AjrCommon() {
  return (
    <>
      <p>
        <strong>Les notes AJR sont des notes absolues du cycle de vie. Elles ne sont pas des quartiles de citations et ne doivent pas être interprétées comme des classements relatifs au sein d’une matière.</strong>
      </p>
      <h2 id="scope">Quelles revues sont notées</h2>
      <p>
        L’AJR est publié uniquement pour les revues de la <Link href={L('/core-collection/')}>Collection principale</Link>. Une note repose sur des preuves tirées du site web de la revue elle-même, que POSI recueille et contrôle chaque mois pour les revues de la Collection principale. Les autres revues, y compris celles trouvées par la recherche de revues et le répertoire, n’affichent aucune donnée AJR : ni score, ni note, ni étape du cycle de vie. Leur performance en citations est présentée par le PNCI, le PCS et le Classement par citations.
      </p>
      <h2 id="evidence">D’où proviennent les preuves</h2>
      <p>
        La gouvernance éditoriale, l’intégrité de la recherche et la transparence sont notées à partir de preuves publiées, dans l’ordre suivant :
      </p>
      <ul>
        <li><strong>Le site web de la revue</strong> : ses pages de politiques, recueillies lors de chaque exécution mensuelle.</li>
        <li><strong>Les politiques applicables à l’ensemble de l’éditeur</strong> : lorsqu’un éditeur déclare qu’une politique (éthique de la publication, corrections, qualité d’auteur, conflits d’intérêts, usage de l’IA, données, contrôle de similitude, éthique de la recherche, réclamations, droit d’auteur, propriété, publicité) couvre toutes ses revues et que POSI a vérifié cette page, la revue en hérite. Les éléments propres à la revue, tels que le comité éditorial, le processus d’évaluation par les pairs, le modèle d’accès et les frais, ne sont jamais hérités.</li>
        <li><strong>Les notices Crossref de la revue</strong> : parmi ses articles les plus récents publiés au cours des trois dernières années (jusqu’à 100, au moins 20), lorsque la moitié au moins comporte une licence pour l’article publié, cela constitue une preuve de ses conditions de droit d’auteur et de licence ; lorsque la moitié au moins comporte une politique de mise à jour Crossmark, celle-ci vaut politique de corrections et de rétractations. Les déclarations figurant dans des articles particuliers (dates d’évaluation, conflits d’intérêts, disponibilité des données) ne sont pas considérées comme la politique de la revue.</li>
      </ul>
      <p>
        Une source ultérieure ne fait que compléter ce qu’une source antérieure n’a pas permis d’établir ; elle ne prévaut jamais sur ce que montre le site web de la revue. Les preuves inaccessibles ne sont pas retenues contre la revue. Il s’agit de la règle de couverture des preuves EC-1.1, utilisée par AJR-E-1.2 et AJR-M-1.2 depuis la nouvelle notation d’octobre 2026 (7 octobre).
      </p>
      <h2 id="scale">Échelle de notation</h2>
      <p>Chaque note AJR est déduite du score AJR au moyen d’un tableau unique :</p>
      <AjrRatingScale locale="fr" />
      <p>
        Exemple : AJR-E 85.72 / 100 correspond à la note A ; AJR-M 82.64 / 100, à la note A−. La note n’est pas un quartile et n’est pas relative aux autres revues de la matière. Les quartiles E-Q et M-Q publiés antérieurement sont retirés et ne sont pas convertis en notes.
      </p>
      <h2 id="lifecycle">Cycle de vie</h2>
      <ul>
        <li><strong>Observation</strong> : de 0 à 11 mois depuis la première publication. Aucun score.</li>
        <li><strong>AJR-E</strong>, notation des revues en début de parcours : de 12 à 59 mois.</li>
        <li><strong>AJR-M</strong>, notation des revues établies : 60 mois ou plus.</li>
      </ul>
      <p>
        L’étape du cycle de vie d’une revue ne détermine pas son Classement par citations, calculé à partir du PNCI au sein de sa catégorie PSC (<Link href={L('/methodology/#ranking')}>méthodologie</Link>).
      </p>
      <h2 id="updates">Mises à jour</h2>
      <p>
        Les revues de la Collection principale sont renotées chaque mois, le 7. Chaque exécution recueille de nouveau les preuves sur le site web de la revue, dans ses notices Crossref et dans OpenAlex, et calcule l’étape du cycle de vie à la date de notation ; une revue passe ainsi de l’Observation à AJR-E à 12 mois, puis à AJR-M à 60 mois, sans attendre un examen. Les preuves inaccessibles lors d’une exécution ne sont pas retenues contre la revue : les preuves antérieures sont conservées. Chaque note indique sa date et la version du modèle.
      </p>
    </>
  )
}
