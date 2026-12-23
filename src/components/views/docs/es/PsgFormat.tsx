import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { Table } from '../shared/PsgFormat'

export const meta = {
  title: 'Formato de citas autor-fecha PSG',
  description:
    'Formato de citas autor-fecha PSG: norma oficial de citas de Panorama Scholarly Group. Incluye las citas en el texto, las reglas de la lista de referencias y ejemplos de revistas, libros, conjuntos de datos, software, herramientas de IA y fuentes multilingües.',
}

const L = (p: string) => localizedHref('es', p)

const CONTENTS: [string, string][] = [
  ['in-text', 'Citas en el texto'],
  ['reference-list', 'Formatos de la lista de referencias'],
  ['rules', 'Reglas fijas'],
  ['batch', 'Conversión múltiple'],
  ['definition', 'Definición oficial'],
]

function Example({ children, intext }: { children: React.ReactNode; intext?: string }) {
  return (
    <>
      <div className="formula" lang="en" style={{ fontSize: 13, lineHeight: 1.6, overflowWrap: 'anywhere', marginTop: '0.75rem' }}>{children}</div>
      {intext && <p className="text-[14px]">En el texto: <code>{intext}</code></p>}
    </>
  )
}

export function Page() {
  return (
    <div>
      <PageHeader
        locale="es"
        title="Formato de citas autor-fecha PSG"
        crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Documentación', href: L('/docs/') }, { label: 'Formato PSG' }]}
      >
        <p>
          El formato PSG es el formato de citas autor-fecha de Panorama Scholarly Group. Sigue la estructura autor-fecha del estilo Chicago, con prácticas inspiradas en APA para los metadatos digitales, y añade reglas para la normalización de DOI, las referencias multilingües, los conjuntos de datos, el software, las herramientas de IA y la integridad de las referencias.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="es" />

      <div className="doc">
        <div className="formula mb-12">
          <p>Estructura básica</p>
          <p lang="en" style={{ overflowWrap: 'anywhere' }}>
            Author. Year. &ldquo;Article Title.&rdquo; <em>Journal Name</em> Volume, no. Issue: Pages. https://doi.org/…
          </p>
        </div>

        <section aria-labelledby="in-text">
          <h2 id="in-text">1. Citas en el texto</h2>
          <p>Las citas PSG en el texto indican el autor y el año entre paréntesis. Solo se escriben los apellidos, sin coma entre el autor y el año.</p>
          <Table
            head={['Tipo', 'Formato PSG']}
            rows={[
              ['1 autor', '(Smith 2024)'],
              ['2 autores', '(Smith and Lee 2024)'],
              ['3 autores', '(Smith, Lee, and Wang 2024)'],
              ['4 o más autores', '(Smith et al. 2024)'],
              ['Con número de página', '(Smith 2024, 25)'],
              ['Intervalo de páginas', '(Smith 2024, 25–27)'],
              ['Varias fuentes', '(Chen 2021; Kim 2022; Smith 2024)'],
              ['Sin fecha', '(Smith n.d.)'],
              ['Mismo autor, mismo año', '(Smith 2024a, 2024b)'],
            ]}
          />
        </section>

        <section aria-labelledby="reference-list">
          <h2 id="reference-list">2. Formatos de la lista de referencias</h2>

          <h3>Artículo de revista</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First, and First Last. Year. &ldquo;Title.&rdquo; Journal Vol, no. Issue: Pages. https://doi.org/…</code></p>
          <Example intext="(Smith, Lee, and Wang 2024)">
            Smith, John A., Helen K. Lee, and Ming Wang. 2024. &ldquo;Artificial Intelligence and Administrative
            Reform in Local Government.&rdquo; <em>Journal of Public Governance and Society</em> 12, no. 2: 45–63.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Número de artículo (sin intervalo de páginas)</h3>
          <Example intext="(Chen and Park 2023)">
            Chen, Li, and Sungho Park. 2023. &ldquo;Digital Learning Anxiety among University Students.&rdquo;{' '}
            <em>Educational Psychology Review</em> 35, no. 2: Article 108. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Libro</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First. Year. Book Title: Subtitle. Place: Publisher.</code></p>
          <Example intext="(Giddens 1991)">
            Giddens, Anthony. 1991. <em>Modernity and Self-Identity: Self and Society in the Late Modern Age.</em>{' '}
            Stanford: Stanford University Press.
          </Example>

          <h3>Capítulo de libro</h3>
          <Example intext="(Lee 2022, 60)">
            Lee, Hyun K. 2022. &ldquo;Artificial Intelligence in Public Administration.&rdquo; In <em>Digital
            Governance in Asia</em>, edited by John Smith and Robert Brown, 55–78. Singapore: Springer.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Página web</h3>
          <Example intext="(Panorama Scholarly Group 2026)">
            Panorama Scholarly Group. 2026. &ldquo;Publication Ethics.&rdquo; Accessed June 24, 2026.
            https://example.com/publication-ethics
          </Example>

          <h3>Informe gubernamental o institucional</h3>
          <Example intext="(Ministry of Education 2024)">
            Ministry of Education. 2024. <em>Annual Report on Higher Education Development.</em> Seoul:
            Ministry of Education. https://example.gov/report
          </Example>

          <h3>Fuente en chino</h3>
          <p>Título en la lengua original + traducción al inglés entre corchetes. Los nombres de los autores se escriben en alfabeto latino (pinyin).</p>
          <Example intext="(Wang and Li 2023)">
            Wang, Ming, and Hua Li. 2023. &ldquo;数字治理背景下的公共服务改革 [Public Service Reform in the
            Context of Digital Governance].&rdquo; <em>公共行政研究 [Public Administration Research]</em> 15,
            no. 2: 45–58. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Fuente en coreano</h3>
          <Example intext="(Kim 2024)">
            Kim, Minsoo. 2024. &ldquo;공공기관의 디지털 전환과 조직성과 [Digital Transformation and
            Organizational Performance in Public Institutions].&rdquo; <em>한국행정학보 [Korean Public
            Administration Review]</em> 58, no. 1: 101–125. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Conjunto de datos</h3>
          <Example intext="(Lee 2024)">
            Lee, Sungho. 2024. <em>Survey Data on Digital Public Service Satisfaction in South Korea.</em>{' '}
            Data set. Zenodo. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>Software / repositorio de GitHub</h3>
          <Example intext="(Chen 2024)">
            Chen, Li. 2024. <em>OJS Reference Checker.</em> Source code. GitHub.
            https://github.com/example/ojs-reference-checker
          </Example>

          <h3>Herramienta de IA</h3>
          <Example intext="(OpenAI 2026)">
            OpenAI. 2026. <em>ChatGPT.</em> Large language model. https://chat.openai.com/
          </Example>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">3. Reglas fijas</h2>
          <Table
            head={['Elemento', 'Regla PSG']}
            rows={[
              ['Estilo en el texto', 'Autor y año entre paréntesis, sin coma entre ambos'],
              ['Posición del año', 'Después del autor en la lista de referencias, sin paréntesis'],
              ['Mismo autor, mismo año', 'Se añade a, b, c al año tanto en la lista de referencias como en la cita en el texto (2024a, 2024b), por orden de título'],
              ['Sin fecha', 'Se escribe n.d. en lugar del año'],
              ['Título de artículo', 'Comillas tipográficas “ ”; el punto va dentro de la comilla de cierre'],
              ['Título de libro, informe, conjunto de datos o software', 'Cursiva, sin comillas; termina en punto'],
              ['Nombre de la revista', 'Cursiva; en las copias de texto sin formato no se marca'],
              ['Volumen y número', '12, no. 2'],
              ['Intervalo de páginas', '45–63 (semirraya, no guion)'],
              ['Número de artículo', 'Article 108 (en lugar del intervalo de páginas)'],
              ['Formato del DOI', 'Siempre https://doi.org/…'],
              ['Después del DOI o la URL', 'Sin punto final'],
              ['Título multilingüe', 'Título original + [traducción al inglés] entre corchetes'],
              ['Conector entre autores', 'and (no &)'],
              ['4 o más autores en el texto', 'Primer apellido + et al. (sin coma antes de et al.)'],
              ['Formato del autor (primero)', 'Last, First (apellido, nombre)'],
              ['Formato del autor (siguientes)', 'First Last (nombre y apellido)'],
            ]}
          />
        </section>

        <section aria-labelledby="batch">
          <h2 id="batch">4. Conversión múltiple</h2>
          <p>
            El <Link href={L('/cite/')}>generador de citas</Link> convierte 100 o más referencias al formato PSG de una sola vez (hasta 1000). Pegue los DOI uno por línea, pegue una lista de referencias en estilo APA, AMA, MLA, Chicago, IEEE, Harvard o GB/T, o abra un archivo exportado en BibTeX, RIS o CSL JSON. Los DOI se consultan en bloque en Crossref, con OpenAlex como alternativa; las referencias sin DOI se cotejan por título, y toda coincidencia no confirmada por su DOI se señala para su comprobación. Las obras de los mismos autores y el mismo año dentro de una conversión reciben los sufijos a, b, c, por orden de título, tanto en la referencia como en la cita en el texto. El resultado puede ordenarse alfabéticamente, copiarse o descargarse.
          </p>
        </section>

        <section aria-labelledby="definition">
          <h2 id="definition">5. Definición oficial</h2>
          <div className="callout">
            <p>
              El <strong>formato PSG</strong> es el formato oficial de citas autor-fecha de Panorama Scholarly Group. Utiliza la estructura autor-fecha del estilo Chicago, prácticas de metadatos digitales inspiradas en APA y reglas propias de PSG para la normalización de DOI, las referencias multilingües, los conjuntos de datos, el software, las herramientas de IA y la integridad de las referencias.
            </p>
          </div>
        </section>

        <p className="text-[14px]" style={{ marginTop: '2.5rem' }}>
          <Link href={L('/cite/')}>Generador de citas</Link> · <Link href={L('/editorial-policy/')}>Política editorial</Link> · <Link href={L('/about/')}>Acerca de POSI</Link>
        </p>
      </div>
    </div>
  )
}
