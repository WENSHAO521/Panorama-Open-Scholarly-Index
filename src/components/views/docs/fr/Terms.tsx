import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Conditions d’utilisation',
  description: 'Conditions régissant l’utilisation de Panorama Open Scholarly Index sur posi.panorama-sg.com.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Conditions d’utilisation" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Informations juridiques' }, { label: 'Conditions d’utilisation' }]}>
        <p className="max-w-[68ch]">
          Les présentes conditions régissent l’utilisation de posi.panorama-sg.com (« POSI »), publié par Panorama Scholarly Group Ltd., RAS de Hong Kong (« nous »). L’utilisation de POSI vaut acceptation de ces conditions.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          Cette traduction est fournie à titre d’information. En cas de divergence entre la version française et l’<Link href="/terms/">original anglais</Link>, ce dernier prévaut.
        </p>
        <section aria-labelledby="service">
          <h2 id="service">1. Le service</h2>
          <p>
            POSI est un index de citations et un répertoire de revues. Son contenu associe les métadonnées de Crossref et d’OpenAlex à la classification thématique, à l’évaluation et aux classements propres à POSI, établis selon la <Link href={L('/methodology/')}>méthodologie</Link> et la <Link href={L('/editorial-policy/')}>politique éditoriale</Link> publiées.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">2. Licences des données et du logiciel</h2>
          <p>
            Les données de POSI sont proposées sous licence CC BY 4.0 : elles peuvent être réutilisées et redistribuées avec mention de POSI. Les métadonnées de tiers conservent leur licence d’origine. Le logiciel de POSI est proposé sous licence MIT. L’utilisation du nom et du logo de POSI d’une manière suggérant son approbation n’est pas autorisée.
          </p>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">3. Utilisation des classements et des certificats</h2>
          <p>
            Les recommandations d’<Link href={L('/responsible-use/')}>usage responsable</Link> font partie des présentes conditions. Un certificat d’indexation atteste qu’une publication est parue dans une revue indexée par POSI à la date de délivrance ; toute personne peut le contrôler à la page de <Link href={L('/certificate/verify/')}>vérification des certificats</Link>. Il est interdit de modifier un certificat ou de présenter l’indexation comme une certification de la Collection principale lorsque tel n’est pas le cas.
          </p>
        </section>

        <section aria-labelledby="warranty">
          <h2 id="warranty">4. Absence de garantie</h2>
          <p>
            POSI est fourni « en l’état ». Nous nous efforçons de maintenir l’exactitude des notices et de corriger rapidement les erreurs, mais nous ne garantissons pas qu’une notice, un score ou un classement soit complet, à jour ou exempt d’erreurs. Les données des registres externes sont affichées telles qu’elles sont fournies.
          </p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">5. Limitation de responsabilité</h2>
          <p>
            Dans toute la mesure permise par la loi, Panorama Scholarly Group Ltd. n’est pas responsable des pertes résultant de la confiance accordée aux données, aux classements ou aux certificats de POSI.
          </p>
        </section>

        <section aria-labelledby="links">
          <h2 id="links">6. Sites externes</h2>
          <p>
            POSI renvoie à des sites web de revues, à des services de résolution de DOI et à d’autres services. Nous ne sommes responsables ni de leur contenu ni de leur disponibilité.
          </p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">7. Droit applicable et modifications</h2>
          <p>
            Les présentes conditions sont régies par le droit de la RAS de Hong Kong. Les modifications sont publiées sur cette page. Les questions peuvent être adressées à <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
