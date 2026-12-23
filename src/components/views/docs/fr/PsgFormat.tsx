import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { Table } from '../shared/PsgFormat'

export const meta = {
  title: 'Format de citation auteur-date PSG',
  description:
    'Format de citation auteur-date PSG : norme de citation officielle de Panorama Scholarly Group. Appels de citation dans le texte, règles de la liste de références et exemples pour les revues, les livres, les jeux de données, les logiciels, les outils d’IA et les sources multilingues.',
}

const L = (p: string) => localizedHref('fr', p)

const CONTENTS: [string, string][] = [
  ['in-text', 'Citations dans le texte'],
  ['reference-list', 'Formats de la liste de références'],
  ['rules', 'Règles fixes'],
  ['batch', 'Conversion par lot'],
  ['definition', 'Définition officielle'],
]

function Example({ children, intext }: { children: React.ReactNode; intext?: string }) {
  return (
    <>
      <div className="formula" lang="en" style={{ fontSize: 13, lineHeight: 1.6, overflowWrap: 'anywhere', marginTop: '0.75rem' }}>{children}</div>
      {intext && <p className="text-[14px]">Dans le texte : <code>{intext}</code></p>}
    </>
  )
}

export function Page() {
  return (
    <div>
      <PageHeader
        locale="fr"
        title="Format de citation auteur-date PSG"
        crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Documentation', href: L('/docs/') }, { label: 'Format PSG' }]}
      >
        <p>
          Le format PSG est le format de citation auteur-date de Panorama Scholarly Group. Il suit la structure auteur-date du style Chicago, avec des pratiques inspirées de l’APA pour les métadonnées numériques, et ajoute des règles pour la normalisation des DOI, les références multilingues, les jeux de données, les logiciels, les outils d’IA et l’intégrité des références.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="fr" />

      <div className="doc">
        <div className="formula mb-12">
          <p>Structure de base</p>
          <p lang="en" style={{ overflowWrap: 'anywhere' }}>
            Author. Year. &ldquo;Article Title.&rdquo; <em>Journal Name</em> Volume, no. Issue: Pages. https://doi.org/…
          </p>
        </div>

        <section aria-labelledby="in-text">
          <h2 id="in-text">1. Citations dans le texte</h2>
          <p>Les citations PSG dans le texte indiquent l’auteur et l’année entre parenthèses. Seuls les noms de famille sont mentionnés, sans virgule entre l’auteur et l’année.</p>
          <Table
            head={['Type', 'Format PSG']}
            rows={[
              ['1 auteur', '(Smith 2024)'],
              ['2 auteurs', '(Smith and Lee 2024)'],
              ['3 auteurs', '(Smith, Lee, and Wang 2024)'],
              ['4 auteurs ou plus', '(Smith et al. 2024)'],
              ['Avec numéro de page', '(Smith 2024, 25)'],
              ['Intervalle de pages', '(Smith 2024, 25–27)'],
              ['Plusieurs sources', '(Chen 2021; Kim 2022; Smith 2024)'],
              ['Sans date', '(Smith n.d.)'],
              ['Même auteur, même année', '(Smith 2024a, 2024b)'],
            ]}
          />
        </section>

        <section aria-labelledby="reference-list">
          <h2 id="reference-list">2. Formats de la liste de références</h2>

          <h3>Article de revue</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First, and First Last. Year. &ldquo;Title.&rdquo; Journal Vol, no. Issue: Pages. https://doi.org/…</code></p>
          <Example intext="(Smith, Lee, and Wang 2024)">
            Smith, John A., Helen K. Lee, and Ming Wang. 2024. &ldquo;Artificial Intelligence and Administrative
            Reform in Local Government.&rdquo; <em>Journal of Public Governance and Society</em> 12, no. 2: 45–63.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Numéro d’article (sans intervalle de pages)</h3>
          <Example intext="(Chen and Park 2023)">
            Chen, Li, and Sungho Park. 2023. &ldquo;Digital Learning Anxiety among University Students.&rdquo;{' '}
            <em>Educational Psychology Review</em> 35, no. 2: Article 108. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Livre</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First. Year. Book Title: Subtitle. Place: Publisher.</code></p>
          <Example intext="(Giddens 1991)">
            Giddens, Anthony. 1991. <em>Modernity and Self-Identity: Self and Society in the Late Modern Age.</em>{' '}
            Stanford: Stanford University Press.
          </Example>

          <h3>Chapitre de livre</h3>
          <Example intext="(Lee 2022, 60)">
            Lee, Hyun K. 2022. &ldquo;Artificial Intelligence in Public Administration.&rdquo; In <em>Digital
            Governance in Asia</em>, edited by John Smith and Robert Brown, 55–78. Singapore: Springer.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Page web</h3>
          <Example intext="(Panorama Scholarly Group 2026)">
            Panorama Scholarly Group. 2026. &ldquo;Publication Ethics.&rdquo; Accessed June 24, 2026.
            https://example.com/publication-ethics
          </Example>

          <h3>Rapport gouvernemental ou institutionnel</h3>
          <Example intext="(Ministry of Education 2024)">
            Ministry of Education. 2024. <em>Annual Report on Higher Education Development.</em> Seoul:
            Ministry of Education. https://example.gov/report
          </Example>

          <h3>Source en chinois</h3>
          <p>Titre dans la langue d’origine + traduction anglaise entre crochets. Les noms des auteurs sont écrits en alphabet latin (pinyin).</p>
          <Example intext="(Wang and Li 2023)">
            Wang, Ming, and Hua Li. 2023. &ldquo;数字治理背景下的公共服务改革 [Public Service Reform in the
            Context of Digital Governance].&rdquo; <em>公共行政研究 [Public Administration Research]</em> 15,
            no. 2: 45–58. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Source en coréen</h3>
          <Example intext="(Kim 2024)">
            Kim, Minsoo. 2024. &ldquo;공공기관의 디지털 전환과 조직성과 [Digital Transformation and
            Organizational Performance in Public Institutions].&rdquo; <em>한국행정학보 [Korean Public
            Administration Review]</em> 58, no. 1: 101–125. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Jeu de données</h3>
          <Example intext="(Lee 2024)">
            Lee, Sungho. 2024. <em>Survey Data on Digital Public Service Satisfaction in South Korea.</em>{' '}
            Data set. Zenodo. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Logiciel / dépôt GitHub</h3>
          <Example intext="(Chen 2024)">
            Chen, Li. 2024. <em>OJS Reference Checker.</em> Source code. GitHub.
            https://github.com/example/ojs-reference-checker
          </Example>

          <h3>Outil d’IA</h3>
          <Example intext="(OpenAI 2026)">
            OpenAI. 2026. <em>ChatGPT.</em> Large language model. https://chat.openai.com/
          </Example>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">3. Règles fixes</h2>
          <Table
            head={['Élément', 'Règle PSG']}
            rows={[
              ['Style dans le texte', 'Auteur et année entre parenthèses, sans virgule entre les deux'],
              ['Position de l’année', 'Après l’auteur dans la liste de références, sans parenthèses'],
              ['Même auteur, même année', 'Ajout de a, b, c à l’année dans la liste de références comme dans la citation dans le texte (2024a, 2024b), par ordre de titre'],
              ['Sans date', 'n.d. remplace l’année'],
              ['Titre d’article', 'Guillemets anglais “ ” ; le point se place à l’intérieur du guillemet fermant'],
              ['Titre de livre, rapport, jeu de données ou logiciel', 'Italique, sans guillemets ; se termine par un point'],
              ['Nom de la revue', 'Italique ; non marqué dans les copies en texte brut'],
              ['Volume et numéro', '12, no. 2'],
              ['Intervalle de pages', '45–63 (tiret demi-cadratin, et non trait d’union)'],
              ['Numéro d’article', 'Article 108 (à la place de l’intervalle de pages)'],
              ['Format du DOI', 'Toujours https://doi.org/…'],
              ['Après le DOI ou l’URL', 'Pas de point final'],
              ['Titre multilingue', 'Titre original + [traduction anglaise] entre crochets'],
              ['Liaison entre auteurs', 'and (et non &)'],
              ['4 auteurs ou plus dans le texte', 'Premier nom de famille + et al. (sans virgule avant et al.)'],
              ['Format de l’auteur (premier)', 'Last, First (nom, prénom)'],
              ['Format de l’auteur (suivants)', 'First Last (prénom et nom)'],
            ]}
          />
        </section>

        <section aria-labelledby="batch">
          <h2 id="batch">4. Conversion par lot</h2>
          <p>
            Le <Link href={L('/cite/')}>générateur de citations</Link> convertit 100 références ou plus au format PSG en une seule fois (jusqu’à 1000). Il accepte des DOI collés à raison d’un par ligne, une liste de références en style APA, AMA, MLA, Chicago, IEEE, Harvard ou GB/T, ou un fichier exporté en BibTeX, RIS ou CSL JSON. Les DOI sont recherchés par lots dans Crossref, avec OpenAlex comme solution de repli ; les références sans DOI sont rapprochées par leur titre, et toute correspondance non confirmée par son DOI est signalée pour vérification. Les publications des mêmes auteurs et de la même année au sein d’une conversion reçoivent les suffixes a, b, c, par ordre de titre, dans la référence comme dans la citation dans le texte. Le résultat peut être trié par ordre alphabétique, copié ou téléchargé.
          </p>
        </section>

        <section aria-labelledby="definition">
          <h2 id="definition">5. Définition officielle</h2>
          <div className="callout">
            <p>
              Le <strong>format PSG</strong> est le format de citation auteur-date officiel de Panorama Scholarly Group. Il utilise la structure auteur-date du style Chicago, des pratiques de métadonnées numériques inspirées de l’APA et des règles propres à PSG pour la normalisation des DOI, les références multilingues, les jeux de données, les logiciels, les outils d’IA et l’intégrité des références.
            </p>
          </div>
        </section>

        <p className="text-[14px]" style={{ marginTop: '2.5rem' }}>
          <Link href={L('/cite/')}>Générateur de citations</Link> · <Link href={L('/editorial-policy/')}>Politique éditoriale</Link> · <Link href={L('/about/')}>À propos de POSI</Link>
        </p>
      </div>
    </div>
  )
}
