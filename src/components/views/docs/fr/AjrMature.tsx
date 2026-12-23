import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR-M : notation des revues établies',
  description: 'AJR-M note les revues 60 mois ou plus après leur première publication, sous la forme d’un score AJR (0–100) et d’une note AJR (de A+ à D). Il n’est jamais calculé avec la grille applicable au début de parcours.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="fr" title="AJR-M : notation des revues établies" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">
          Pour les revues 60 mois ou plus après leur première publication (<code>AJR-M-1.2</code> depuis la nouvelle notation d’octobre 2026).
        </p>
      </PageHeader>

      <div className="doc">
        <p>
          AJR-M pondère la performance en citations avec la production, la gouvernance, l’infrastructure, la portée et la transparence. Une revue établie n’est jamais évaluée avec la grille <Link href={L('/ratings/early-stage/')}>AJR-E</Link>. Tant qu’AJR-M n’a pas été exécuté pour une revue, sa page affiche « AJR-M : pas encore notée » ; les preuves manquantes réduisent ce qui est évalué et ne comptent jamais pour zéro.
        </p>
        <AjrCommon locale="fr" />
      </div>
    </div>
  )
}
