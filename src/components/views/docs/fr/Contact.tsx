import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Contact',
  description: 'Contacter l’équipe éditoriale de POSI au sujet de la certification, des corrections de notices, des certificats et des données.',
}

const L = (p: string) => localizedHref('fr', p)

// Subject lines stay in English, as the editorial team sorts enquiries by them.
const TOPICS = [
  { topic: 'Certification pour la Collection principale', subject: 'POSI Certification: [Journal title]', body: 'À demander au moyen du formulaire de certification, qui prépare le courrier électronique.', href: '/certification/', cta: 'Demander la certification' },
  { topic: 'Correction d’une notice', subject: 'POSI Correction: [Journal title or ISSN]', body: 'Pour un ISSN, un éditeur, une catégorie thématique ou une autre donnée erronée dans une notice de POSI. Les données des registres externes se corrigent dans Crossref ou OpenAlex ; voir « Sources de données et accès ».', href: '/docs/data/#corrections', cta: 'Sources de données et accès' },
  { topic: 'Recours', subject: 'POSI Appeal: [Journal title]', body: 'Pour contester une décision de certification, un avertissement, une suspension ou une radiation. Joindre les preuves pertinentes.', href: '/editorial-policy/#appeals', cta: 'Procédure de recours' },
  { topic: 'Certificat d’indexation', subject: 'POSI Certificate: [Certificate number]', body: 'Pour toute question sur un certificat ou sa vérification.', href: '/docs/certificates/', cta: 'Fonctionnement des certificats' },
  { topic: 'Données et licences', subject: 'POSI Data', body: 'Pour les données en masse, la réutilisation et l’attribution.', href: '/datasets/', cta: 'Téléchargement des données' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="Contact" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'À propos', href: L('/about/') }, { label: 'Contact' }]}>
        <p className="max-w-[68ch]">
          Écrire à <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a> en indiquant l’objet correspondant à la demande. Un accusé de réception est envoyé sous deux à trois jours ouvrables.
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                Objet : <span className="font-mono" lang="en" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
              </p>
              <Link href={L(t.href)} className="tlink mt-2 inline-block text-[15px]">{t.cta}</Link>
            </li>
          ))}
        </ul>

        <aside>
          <address className="not-italic text-[17px] leading-relaxed">
            <p className="font-medium" style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</p>
            <p className="mt-1" style={{ color: 'var(--ink-2)' }}>
              Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
              625 Nathan Road, Kowloon<br />
              Hong Kong SAR
            </p>
            <p className="mt-3"><a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a></p>
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>Les évaluations de certification demandent de dix à vingt jours ouvrables.</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
