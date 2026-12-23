import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { MAX_DOIS } from '@/lib/certificate'
import { ZONES_VERSION } from '@/lib/zones'

export const meta = {
  title: 'Fonctionnement des certificats',
  description: 'Ce qu’atteste un certificat d’indexation POSI, comment ses numéros sont établis et comment il est vérifié sans serveur.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div className="max-w-[820px]">
      <PageHeader locale="fr" title="Fonctionnement des certificats" crumbs={[{ label: 'Documentation', href: L('/docs/') }, { label: 'Certificats' }]}>
        <p>
          Un certificat d’indexation atteste que des publications déterminées sont indexées dans Panorama Open Scholarly Index et indique si chacune est parue dans une revue de la Collection principale. Il peut être délivré sur la <Link href={L('/certificate/')} className="tlink">page des certificats</Link>, gratuitement et immédiatement.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 style={{ marginTop: 0 }}>Ce que POSI indexe</h2>
        <p>
          POSI indexe toutes les revues disposant de DOI enregistrés auprès de Crossref ou de DataCite, ou d’une notice de source dans OpenAlex. Chaque DOI est contrôlé auprès de l’agence qui l’a enregistré, telle qu’indiquée par doi.org. Une publication est indexée lorsque Crossref détient son DOI en tant qu’article de revue sous l’ISSN d’une revue ; lorsque DataCite, ou Zenodo pour un DOI Zenodo, le détient en tant qu’article d’une revue dotée d’un ISSN ; ou, à défaut, lorsqu’OpenAlex l’enregistre avec une revue pour source. Les livres, chapitres, jeux de données et preprints ne sont pas des publications de revue et ne sont pas certifiés, pas plus que les articles de revue dont la notice n’indique aucun ISSN de revue.
        </p>
        <p>
          Google Scholar ne dispose pas d’API publique et n’autorise pas les requêtes automatisées ; il ne peut donc pas faire partie du contrôle. Les résultats associent à chaque publication un lien vers une recherche Google Scholar, afin que sa présence puisse être confirmée manuellement.
        </p>
        <p>
          Au sein de l’index, les revues ayant demandé la certification et satisfait à l’évaluation éditoriale PQF forment la <Link href={L('/core-collection/')}>Collection principale</Link>. Le certificat indique le statut de la revue de chaque publication : <strong>Core Collection</strong> ou <strong>Indexed</strong>.
        </p>
        <h2>Contenu du certificat</h2>
        <ul>
          <li>Un numéro de certificat, la date de délivrance et l’instantané des données ayant servi au contrôle.</li>
          <li>Le demandeur, l’affiliation et l’objet, tels que saisis par la personne qui délivre le certificat. Ces informations ne sont pas vérifiées.</li>
          <li>Pour chaque publication indexée : titre, auteurs, revue, volume, numéro, pages, année, DOI, ISSN, registre par lequel elle a été indexée, numéro d’enregistrement, statut de la revue et nombre de citations dans le registre à la date de délivrance.</li>
          <li>Un code QR et une adresse de vérification.</li>
        </ul>
        <p>
          Jusqu’à {MAX_DOIS} DOI peuvent être contrôlés à la fois. Les DOI non indexés sont comptés, mais non énumérés. Les certificats sont délivrés en anglais.
        </p>
        <h2>Établissement des numéros</h2>
        <p>
          Le <strong>numéro de certificat</strong> (<code>PC-XXXX-XXXX-XXXX</code>) correspond aux 12 premiers chiffres hexadécimaux du SHA-256 de <code>POSI-CERT-2|date of issue|snapshot|DOIs</code>, les DOI étant convertis en minuscules et triés. Le <strong>numéro d’enregistrement</strong> (<code>POSI-A-XXXXX-XXXXX</code>) correspond aux 10 premiers chiffres hexadécimaux du SHA-256 du DOI en minuscules ; une publication conserve donc le même numéro d’enregistrement quoi qu’il advienne de sa revue. Tous deux sont déterministes et peuvent être recalculés par toute personne ; le code se trouve dans <code>src/lib/certificate.ts</code>.
        </p>
        <h2>Fonctionnement de la vérification</h2>
        <p>La vérification ne dépend pas d’un registre des certificats délivrés. Chaque certificat est rétabli à partir de son contenu :</p>
        <ul>
          <li>Le numéro de certificat est recalculé à partir de la date, de l’instantané et de la liste des DOI contenus dans le lien. Une discordance signifie que le certificat a été modifié.</li>
          <li>Chaque DOI est contrôlé de nouveau auprès de Crossref, DataCite, Zenodo, OpenAlex et de l’index POSI actuel. Les changements survenus depuis la délivrance, comme la sortie d’une revue de la Collection principale, sont signalés.</li>
        </ul>
        <p>
          Les faits étant contrôlés de nouveau à chaque fois, un certificat affirmant à tort qu’une publication est indexée échoue à la vérification, quel qu’en soit l’auteur. Les noms et objets imprimés ne figurent pas dans le lien et ne sont pas vérifiés ; les destinataires d’un certificat doivent confirmer l’identité séparément.
        </p>
        <h2 id="zone-certificates">Certificats de Zone</h2>
        <p>
          Un <Link href={L('/certificate/zone/')}>certificat de Zone</Link> atteste la <Link href={L('/methodology/#zones')}>POSI Zone</Link> d’une revue dans le Classement par citations en vigueur, c’est-à-dire la zone de son percentile de PNCI au sein de sa catégorie thématique PSC (Zone 1 : premiers 5 % ; Zone 2 : 5–20 % supérieurs ; Zone 3 : 20–50 % supérieurs ; Zone 4 : 50 % inférieurs). Il est disponible pour toute revue ayant une Zone <strong>officielle</strong> (rang officiel dans une catégorie d’au moins 50 revues classées), depuis la page de profil de la revue et sans demande préalable.
        </p>
        <ul>
          <li>La catégorie, la Zone, le rang par citations, la taille de la catégorie, le percentile et le quartile de citations.</li>
          <li>Le titre, l’éditeur, les ISSN et le POSI ID de la revue, son PNCI, ainsi que l’instantané du classement, l’instantané des données et la règle de Zones (<code>{ZONES_VERSION}</code>) dont ils proviennent.</li>
        </ul>
        <p>
          Le <strong>numéro de certificat</strong> (<code>PZ-XXXX-XXXX-XXXX</code>) correspond aux 12 premiers chiffres hexadécimaux du SHA-256 de <code>POSI-ZONE-CERT-2|zone rule|date of issue|POSI ID|edition year|category|zone</code>. La vérification le recalcule à partir de la notice de classement en vigueur de la revue. Les rangs sont délibérément omis : un certificat reste valide tant que sa Zone est maintenue et cesse d’être vérifiable lorsque la Zone change ou que l’année de l’édition change, avec la nouvelle édition annuelle de décembre. Le code se trouve dans <code>src/lib/zone-certificate.ts</code>.
        </p>
        <p>
          Les certificats délivrés avant le 28 septembre 2026 mentionnaient des Zones de l’essai retiré fondé sur le PCS (<code>POSI-ZONES-1.0</code>, <code>POSI-ZONE-CERT-1</code>). Ce classement ayant été retiré, ils ne sont plus vérifiables.
        </p>
        <h2>Usage approprié</h2>
        <p>
          Un certificat consigne un statut d’indexation ou une position dans le classement. Il ne constitue pas une évaluation de la qualité d’une publication ou d’une revue. Voir <Link href={L('/responsible-use/')}>usage responsable</Link>.
        </p>
      </div>
    </div>
  )
}
