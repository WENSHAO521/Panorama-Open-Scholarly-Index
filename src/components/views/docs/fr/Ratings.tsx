import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR : notes du développement des revues',
  description: 'L’AJR note le cycle de vie et le développement éditorial des revues de la Collection principale : AJR-E pour les revues de 12 à 59 mois et AJR-M à partir de 60 mois. Le résultat est un score AJR (0–100) et une note AJR de A+ à D, et non un quartile. Il est publié uniquement pour les revues de la Collection principale.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="AJR : notes du développement des revues" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Méthodologie', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          Quelle est la solidité du cycle de vie et du développement éditorial d’une revue ? L’AJR répond par un score AJR et une note AJR. Modèles : <Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link> et <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>. L’AJR est publié uniquement pour les revues de la Collection principale.
        </p>
      </PageHeader>

      <div className="doc">
        <AjrCommon locale="fr" />
      </div>
    </div>
  )
}
