import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: 'Politique de confidentialité',
  description: 'Traitement des données personnelles sur posi.panorama-sg.com : statistiques de fréquentation sans cookies, hébergement, requêtes du navigateur aux registres, courrier électronique, droits de l’utilisateur et coordonnées.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Politique de confidentialité" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Informations juridiques' }, { label: 'Politique de confidentialité' }]}>
        <p className="max-w-[68ch]">
          La présente politique explique quelles données personnelles sont traitées lors de l’utilisation de posi.panorama-sg.com (« POSI »), à quelles fins, pendant combien de temps, qui d’autre les reçoit et quels sont les droits de l’utilisateur. Dernière mise à jour : 23 décembre 2026.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          Cette traduction est fournie à titre d’information. En cas de divergence entre la version française et l’<Link href="/privacy/">original anglais</Link>, ce dernier prévaut.
        </p>
        <section aria-labelledby="controller">
          <h2 id="controller">1. Responsable</h2>
          <p>
            POSI est une publication de Panorama Scholarly Group Ltd., RAS de Hong Kong (« nous »), utilisateur de données (data user) au sens de l’ordonnance de Hong Kong sur les données personnelles (Personal Data (Privacy) Ordinance, Cap. 486) et responsable du traitement au sens des règlements généraux sur la protection des données de l’UE et du Royaume-Uni (RGPD). Questions relatives à la confidentialité : <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. En bref</h2>
          <ul>
            <li>L’ensemble de POSI est utilisable sans compte, et nous ne demandons pas l’identité de l’utilisateur.</li>
            <li>POSI ne dépose pas de cookies propres et ne pratique ni publicité, ni suivi intersites, ni profilage des visiteurs.</li>
            <li>Nous mesurons la fréquentation avec Cloudflare Web Analytics, qui n’utilise pas de cookies et n’enregistre pas les termes de recherche.</li>
            <li>Les recherches de publications sont envoyées directement du navigateur aux registres scientifiques publics, sans passer par POSI.</li>
            <li>Nous ne vendons, ne louons et n’échangeons aucune donnée personnelle.</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. Données traitées et finalités</h2>
          <h3>3.1 Statistiques de fréquentation</h3>
          <p>
            POSI utilise Cloudflare Web Analytics pour savoir quelles pages sont consultées et à quelle vitesse elles se chargent. À l’ouverture d’une page, un petit script transmet le chemin de la page, la page de provenance, le type de navigateur et de système d’exploitation, la taille de l’écran, le pays déduit de la connexion et les temps de chargement. Il ne dépose pas de cookies, n’utilise pas le stockage local, ne relève pas l’empreinte de l’appareil et ne suit pas l’utilisateur sur d’autres sites. La partie requête de l’adresse de la page, où figurent les termes de recherche, n’est pas transmise. Nous ne voyons les résultats que sous forme de totaux agrégés et ne les utilisons pour identifier personne.
          </p>
          <h3>3.2 Hébergement et sécurité</h3>
          <p>
            POSI est diffusé par Cloudflare. Pour fournir les pages et protéger le site contre les abus, Cloudflare traite des données de connexion courantes telles que l’adresse IP, l’adresse demandée, l’heure et le type de navigateur. Lorsqu’il doit distinguer les personnes du trafic automatisé, Cloudflare peut déposer un cookie de sécurité strictement nécessaire. POSI ne conserve aucun journal de serveur.
          </p>
          <h3>3.3 Informations conservées dans le navigateur</h3>
          <p>
            Certaines données sont stockées sur l’appareil de l’utilisateur et ne nous sont jamais envoyées : le choix du thème clair ou sombre (stockage local, jusqu’à son effacement) et les résultats des recherches de publications récentes (stockage de session, supprimé à la fermeture de l’onglet), afin de ne pas répéter la même requête. L’espace de recherche, c’est-à-dire les publications enregistrées, les étiquettes, les notes, les recherches enregistrées et l’historique de recherche, est stocké uniquement dans le navigateur (IndexedDB) et n’est jamais transmis à POSI.
          </p>
          <h3>3.4 Requêtes du navigateur aux registres scientifiques</h3>
          <p>
            La recherche de publications, les pages de publications, l’export de citations et la vérification des certificats envoient la requête directement du navigateur à des services publics, sans passer par POSI. Chacun d’eux reçoit la requête et l’adresse IP, et les traite selon sa propre politique de confidentialité :
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Service</th><th>Utilisation</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex (api.openalex.org)</td><td className={td}>Recherche et détails des publications, vérification des certificats</td></tr>
                <tr><td className={td}>Crossref (api.crossref.org)</td><td className={td}>Métadonnées et recherche de DOI, avis de mise à jour postérieurs à la publication (corrections, rétractations) et solution de repli lorsqu’OpenAlex ne peut répondre</td></tr>
                <tr><td className={td}>DataCite (api.datacite.org), Zenodo (zenodo.org)</td><td className={td}>DOI enregistrés hors de Crossref</td></tr>
                <tr><td className={td}>Europe PMC (www.ebi.ac.uk), Semantic Scholar (api.semanticscholar.org)</td><td className={td}>Recherche de publications, avec OpenAlex</td></tr>
                <tr><td className={td}>ROR (api.ror.org)</td><td className={td}>Recherche d’institutions ; les identifiants candidats des éditeurs proviennent d’OpenAlex, mentionné plus haut</td></tr>
                <tr><td className={td}>Les services ci-dessus et la couche de données de POSI</td><td className={td}>La page d’état envoie à chacun, depuis le navigateur, une requête de lecture minimale pour vérifier s’il est joignable ; elle ne contient aucune information sur l’utilisateur</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>Identification de l’agence ayant enregistré un DOI</td></tr>
                <tr><td className={td}>Open Library (openlibrary.org), Google Books (googleapis.com)</td><td className={td}>Données des livres cités par leur ISBN</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La recherche de revues, les profils de revues, les classements et les pages de méthodologie sont fournis par POSI et ne contactent aucun de ces services.
          </p>
          <h3>3.5 Informations que l’utilisateur nous envoie</h3>
          <p>
            Les demandes de certification, les corrections et les autres demandes nous parviennent par courrier électronique à posi@panorama-sg.com ; POSI ne comporte aucun formulaire web qui enregistre la saisie. Nous utilisons le nom, l’adresse électronique, l’affiliation et le message uniquement pour traiter la demande et, en matière éditoriale, pour conserver une trace de la décision prise.
          </p>
          <p>
            Le nom, l’affiliation et l’objet saisis lors de l’établissement d’un certificat y sont inscrits dans le navigateur et ne nous sont pas envoyés.
          </p>
          <h3>3.6 Métadonnées bibliographiques</h3>
          <p>
            Les noms d’auteurs, les ORCID iD et les affiliations affichés avec les publications proviennent de métadonnées que les éditeurs ont rendues publiques par l’intermédiaire de Crossref et d’OpenAlex. POSI les affiche pour décrire les archives de la science. Pour les faire corriger, il convient de s’adresser à l’éditeur ou au registre ; voir <Link href={L('/docs/data/#corrections')}>sources de données et accès</Link>. Il est également possible de nous écrire afin que nous indiquions la source appropriée.
          </p>

          <h3 id="ai-assistant">3.7 Assistant de recherche IA</h3>
          <p>
            L’assistant de recherche IA est facultatif et reste inactif tant qu’aucune question ne lui est posée. Il peut être utilisé gratuitement dans une limite quotidienne, ou avec sa propre clé d’API pour un service d’IA.
          </p>
          <p>
            Utilisation gratuite : la question, le début de la conversation et les notices bibliographiques trouvées, résumés compris, transitent par le serveur de POSI chez Cloudflare vers un modèle d’IA exploité par Cloudflare (Workers AI). POSI ne les conserve pas et <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare ne les utilise pas pour entraîner des modèles d’IA</a>. Pour appliquer la limite quotidienne, le nombre de questions est conservé chez Cloudflare jusqu’à 00 h 00 UTC sous un code dérivé de l’adresse IP et de la date.
          </p>
          <p>
            Avec sa propre clé : la clé est stockée uniquement dans le navigateur : dans le stockage de session, supprimé à la fermeture de l’onglet, ou dans le stockage local si l’utilisateur demande sa mémorisation, jusqu’à sa suppression. Elle n’est jamais transmise à POSI.
          </p>
          <p>
            Avec sa propre clé, lorsqu’une question est posée ou que des résultats de recherche sont fournis, le navigateur envoie la clé, la question, le début de la conversation et les notices bibliographiques trouvées, résumés compris, directement au service choisi, qui reçoit aussi l’adresse IP et traite ces données en tant que prestataire indépendant, selon sa propre politique de confidentialité :
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a> : stocke les données en République populaire de Chine</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a> : établi aux États-Unis</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a> : établi aux États-Unis ; transmet les requêtes destinées à ChatGPT, Gemini, Qwen et GLM à OpenAI, à Google ou à une entreprise qui exécute le modèle</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a> : peut stocker les données hors du pays de l’utilisateur</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a> : stocke les données en République populaire de Chine</li>
          </ul>
          <p>
            POSI ne conserve aucune de ces conversations, qui disparaissent au rechargement de la page ou à la sortie du site. Aucune information confidentielle ou personnelle ne doit être saisie.
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. Base juridique</h2>
          <p>
            Lorsque le RGPD s’applique, nous nous fondons sur notre intérêt légitime à exploiter, protéger et améliorer un index scientifique public (sections 3.1, 3.2, 3.6 et 3.7) et sur l’exécution des mesures que l’utilisateur demande en nous écrivant (section 3.5). Le stockage sur l’appareil (section 3.3) se limite à ce qui est strictement nécessaire à la fonction utilisée. Les données personnelles sont collectées uniquement à ces fins et ne sont utilisées pour aucune autre.
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. Durée de conservation</h2>
          <ul>
            <li>Statistiques de fréquentation : conservées par Cloudflare sous forme agrégée pendant une durée limitée, selon ses règles de conservation.</li>
            <li>Données de connexion et de sécurité : conservées par Cloudflare uniquement le temps nécessaire à la fourniture et à la protection du service.</li>
            <li>Courrier électronique : tant que la demande est ouverte et, par la suite, uniquement lorsqu’il documente une décision éditoriale.</li>
            <li>Stockage du navigateur : sous le contrôle de l’utilisateur ; il est supprimé lorsque les données du navigateur sont effacées.</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. Destinataires</h2>
          <p>
            Cloudflare, Inc. est notre prestataire d’hébergement, de sécurité et de statistiques de fréquentation, conformément à ses conditions de traitement des données. Notre fournisseur de messagerie conserve les messages qui nous sont envoyés. Pour le reste, nous ne communiquons des données personnelles que lorsque la loi l’exige. Les registres de la section 3.4 reçoivent les requêtes directement du navigateur, en tant que prestataires indépendants ; il en va de même du service choisi lors de l’utilisation de l’assistant de recherche IA (section 3.7).
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. Transferts internationaux</h2>
          <p>
            Cloudflare exploite un réseau mondial ; les données peuvent donc être traitées hors de Hong Kong et hors du pays de l’utilisateur. Lorsque le RGPD s’applique, ces transferts reposent sur la certification de Cloudflare au titre du cadre de protection des données UE–États-Unis ou sur les clauses contractuelles types de la Commission européenne.
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. Droits de l’utilisateur</h2>
          <p>
            L’utilisateur peut demander si nous détenons des données personnelles le concernant, en demander une copie et les faire corriger. Lorsque le RGPD s’applique, il peut en outre demander leur effacement ou la limitation de leur traitement, s’opposer au traitement fondé sur notre intérêt légitime et recevoir dans un format portable les données qu’il nous a fournies. Les demandes sont à adresser à <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> ; nous répondons dans un délai de 40 jours, fixé par l’ordonnance de Hong Kong, et plus tôt lorsque le RGPD impose un mois. POSI n’identifiant pas les visiteurs, nous ne détenons généralement aucune autre donnée sur l’utilisateur que celles qu’il nous a envoyées par courrier électronique.
          </p>
          <p>
            Une réclamation peut également être déposée auprès du Commissariat à la protection des données personnelles de Hong Kong (Office of the Privacy Commissioner for Personal Data) ou de l’autorité de protection des données du lieu de résidence ou de travail.
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. Sécurité</h2>
          <p>
            POSI est un site statique diffusé uniquement en HTTPS, avec une politique de sécurité du contenu qui limite les services externes qu’une page peut contacter. Il ne comporte aucune base de données d’utilisateurs susceptible d’être compromise.
          </p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. Mineurs</h2>
          <p>
            POSI est un outil de recherche destiné aux adultes et ne s’adresse pas aux enfants. Nous ne collectons pas sciemment de données personnelles concernant des enfants.
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. Modifications de la présente politique</h2>
          <p>
            Toute modification est publiée sur cette page, avec mise à jour de la date figurant en tête. Les modifications qui concernent l’utilisation des données sont également annoncées dans les <Link href={L('/announcements/')}>actualités</Link>.
          </p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. Contact</h2>
          <p>Panorama Scholarly Group Ltd., RAS de Hong Kong &middot; <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a></p>
        </section>
      </div>
    </div>
  )
}
