import Link from 'next/link'
import { getAllRecords } from '@/lib/records-data'
import { toIndexRecord, freshnessOf, VERIFICATION, FRESHNESS, type Verification, type Freshness } from '@/lib/records'
import { PageHeader, SectionTitle, VerificationPill, FreshnessTag, fmt } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { RECORDS_FR } from '@/i18n/records-fr'

export const meta = {
  title: 'Provenance et vérification',
  description: 'Comment POSI attribue les états de vérification et d’actualité, ordonne ses sources, résout les doublons et signale les petits échantillons.',
}

const L = (p: string) => localizedHref('fr', p)

const TIERS = [
  { name: 'Identifiants pérennes', body: 'ISSN, ISSN-L, préfixe DOI et identifiant de source OpenAlex. Ils sont contrôlés auprès du registre émetteur avant que toute autre donnée soit considérée comme vérifiée.' },
  { name: 'Métadonnées de registres ouverts', body: 'Crossref, OpenAlex, DOAJ et ISSN Portal. Elles sont reprises telles quelles, avec mention du registre dont elles proviennent.' },
  { name: 'Déclarations des éditeurs', body: 'Périodicité, modèle d’évaluation par les pairs, licence et pays tels que la revue les indique. Elles sont enregistrées comme déclarées, jamais comme observées.' },
  { name: 'Valeurs calculées', body: 'Matières, notes et indicateurs de citations produits par posi-engine selon une spécification nommée et versionnée.' },
]

export function Page() {
  const all = getAllRecords()
  const idx = all.map(toIndexRecord)
  const byV = idx.reduce<Record<string, number>>((a, r) => { a[r.v] = (a[r.v] ?? 0) + 1; return a }, {})
  const byF = all.reduce<Record<string, number>>((a, j) => { const f = freshnessOf(j); a[f] = (a[f] ?? 0) + 1; return a }, {})

  return (
    <div className="space-y-16">
      <PageHeader locale="fr" title="Provenance et vérification" crumbs={[{ label: 'Documentation', href: L('/docs/') }, { label: 'Provenance' }]}>
        <p>
          Chaque notice indique dans quelle mesure elle a été confirmée et quand elle a été modifiée pour la dernière fois. Les identifiants sont contrôlés avant toute autre donnée, les sources ouvertes ont la priorité, et aucune valeur ne change d’état au seul motif qu’elle semble correcte.
        </p>
      </PageHeader>

      <section aria-labelledby="verification">
        <SectionTitle id="verification" aside={`${fmt(idx.length, 'fr')} notices`}>États de vérification</SectionTitle>
        <div className="ledger-scroll">
          <table className="ledger">
            <thead><tr><th>État</th><th>Règle</th><th className="num">Notices</th></tr></thead>
            <tbody>
              {(Object.keys(VERIFICATION) as Verification[]).map(v => (
                <tr key={v}>
                  <td className="whitespace-nowrap"><VerificationPill v={v} locale="fr" /></td>
                  <td className="text-[15px]">{RECORDS_FR.verification[v].rule}</td>
                  <td className="num">{fmt(byV[v] ?? 0, 'fr')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          L’état décrit l’identité de la notice, et non la qualité de la revue. Une notice Discovered portant la mention « À vérifier » peut décrire une excellente revue ; cela signifie seulement que POSI n’a pas encore confirmé la notice.
        </p>
      </section>

      <section aria-labelledby="freshness">
        <SectionTitle id="freshness">Actualité</SectionTitle>
        <ul className="states">
          {(Object.keys(FRESHNESS) as Freshness[]).map(f => (
            <li key={f}>
              <div>
                <FreshnessTag f={f} locale="fr" />
                <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{RECORDS_FR.freshness[f].rule}</p>
              </div>
              <b>{fmt(byF[f] ?? 0, 'fr')}</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
          Les notices de revues suivent un intervalle de 6 à 12 mois. L’actualité est calculée en comparant la date de mise à jour de chaque notice à la date d’arrêt des données ; elle n’est jamais présumée.
        </p>
      </section>

      <section aria-labelledby="order">
        <SectionTitle id="order">Ordre des sources</SectionTitle>
        <ol className="lines">
          {TIERS.map(t => (
            <li key={t.name}>
              <h3 className="h3">{t.name}</h3>
              <p className="mt-1" style={{ color: 'var(--muted)' }}>{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px]">Le type de base de chaque champ figure dans le <Link href={L('/docs/schema/')} className="tlink">schéma des notices</Link>.</p>
      </section>

      <section aria-labelledby="dedup" className="doc">
        <h2 id="dedup" style={{ marginTop: 0 }}>Doublons et identité</h2>
        <p>
          Les notices sont fusionnées par identifiants, dans cet ordre : ISSN-L, paire canonique d’ISSN et identifiant de source OpenAlex. La similitude des titres ne suffit jamais, à elle seule, à fusionner deux notices. Tous les doublons possibles relevés lors de la migration des identités ont été résolus par une interrogation en temps réel : 166 groupes fusionnés, 5 confirmés comme distincts et aucun ambigu. L’audit est accessible depuis <Link href={L('/datasets/#audits')}>Jeux de données</Link>.
        </p>
        <p>
          Une valeur inconnue reste inconnue. Un ISSN, une année, un éditeur ou une licence introuvable est enregistré comme null et affiché « Non renseigné » ; il n’est jamais complété par une supposition.
        </p>

        <h2>Petits échantillons</h2>
        <p>
          Les indicateurs de citations calculés sur très peu de documents sont signalés sur toutes les pages de notices : en dessous de 5 documents, ils sont <em>indicatifs</em> ; de 5 à 19, ils relèvent d’un <em>échantillon limité</em>. Ces mentions accompagnent le chiffre, afin qu’une valeur fondée sur trois articles ne soit jamais lue comme si elle en représentait trois cents.
        </p>

        <h2>Le déclaré et l’observé</h2>
        <p>
          Ce qu’une revue dit d’elle-même (modèle d’évaluation par les pairs, périodicité, licence) est distingué de ce que POSI ou un registre a observé (articles enregistrés, présence dans le DOAJ, pays de l’ISSN). Les pages de notices présentent ces informations dans des sections distinctes, afin qu’une déclaration ne soit jamais présentée comme une mesure.
        </p>
      </section>
    </div>
  )
}
