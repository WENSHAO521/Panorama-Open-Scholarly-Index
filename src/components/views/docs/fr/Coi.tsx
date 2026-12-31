import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'

export const meta = {
  title: 'Conflit d’intérêts',
  description: 'Panorama Scholarly Group publie POSI et publie également des revues. La présente déclaration énumère ces revues et les garanties applicables.',
}

const L = (p: string) => localizedHref('fr', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length
  
  return (
    <div>
      <PageHeader locale="fr" title="Conflit d’intérêts" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'À propos', href: L('/about/') }, { label: 'Conflit d’intérêts' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd. publie POSI et publie également des revues scientifiques. Sur les {core} revues de la Collection principale, {psg.length} sont publiées par Panorama Scholarly Group.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">Garanties</h2>
          <ul>
            <li>Les revues publiées par Panorama Scholarly Group sont évaluées selon les mêmes critères PQF que toutes les autres, sans ajustement de pondération.</li>
            <li>Les rangs, percentiles et quartiles sont produits par un code de calcul versionné à partir des données des registres. Toute modification effectuée en dehors d’un calcul périodique doit être consignée, avec ses justificatifs, dans un registre public.</li>
            <li>Chaque évaluation repose sur des preuves publiques que toute personne peut confronter au site web de la revue et à ses notices Crossref et OpenAlex.</li>
            <li>Ce lien est déclaré sur la page « À propos » et sur la présente page, et les revues concernées sont énumérées ci-dessous.</li>
          </ul>
          <p>
            Les lecteurs doivent tenir compte de ce lien lorsqu’ils interprètent les résultats de ces revues et ne doivent pas se fonder uniquement sur les résultats de POSI pour choisir où publier.
          </p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Revues publiées par Panorama Scholarly Group</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Revue</th><th>ISSN</th></tr></thead>
              <tbody>
                {psg.map(j => (
                  <tr key={j.id}>
                    <td><Link href={L(`/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                    <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RelatedPartySections locale="fr" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">Signaler une préoccupation</h2>
          <p>
            Toute préoccupation concernant l’évaluation d’une revue peut être adressée à <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>. Elle est traitée selon la procédure de recours prévue par la <Link href={L('/editorial-policy/#appeals')}>politique éditoriale</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
