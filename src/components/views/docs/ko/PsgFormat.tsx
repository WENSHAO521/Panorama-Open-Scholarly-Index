import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { Table } from '../shared/PsgFormat'

export const meta = {
  title: 'PSG 저자-연도 인용 형식',
  description:
    'PSG 저자-연도 인용 형식 - Panorama Scholarly Group의 공식 인용 표준. 본문 인용, 참고문헌 목록 규칙과 학술지, 도서, 데이터셋, 소프트웨어, AI 도구 및 다국어 자료의 예시를 다룹니다.',
}

const L = (p: string) => localizedHref('ko', p)

const CONTENTS: [string, string][] = [
  ['in-text', '본문 인용'],
  ['reference-list', '참고문헌 목록 형식'],
  ['rules', '고정 규칙'],
  ['batch', '일괄 변환'],
  ['definition', '공식 정의'],
]

function Example({ children, intext }: { children: React.ReactNode; intext?: string }) {
  return (
    <>
      <div className="formula" lang="en" style={{ fontSize: 13, lineHeight: 1.6, overflowWrap: 'anywhere', marginTop: '0.75rem' }}>{children}</div>
      {intext && <p className="text-[14px]">본문 인용: <code>{intext}</code></p>}
    </>
  )
}

export function Page() {
  return (
    <div>
      <PageHeader
        locale="ko"
        title="PSG 저자-연도 인용 형식"
        crumbs={[{ label: 'POSI', href: L('/') }, { label: '문서', href: L('/docs/') }, { label: 'PSG 형식' }]}
      >
        <p>
          PSG 형식은 Panorama Scholarly Group의 저자-연도 인용 형식입니다. Chicago 방식의 저자-연도 구조와 APA를 참고한 디지털 메타데이터 관행을 따르며, DOI 표준화, 다국어 참고문헌, 데이터셋, 소프트웨어, AI 도구 및 참고문헌 진실성에 관한 규칙을 더했습니다.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ko" />

      <div className="doc">
        <div className="formula mb-12">
          <p>기본 형식</p>
          <p lang="en" style={{ overflowWrap: 'anywhere' }}>
            Author. Year. &ldquo;Article Title.&rdquo; <em>Journal Name</em> Volume, no. Issue: Pages. https://doi.org/…
          </p>
        </div>

        <section aria-labelledby="in-text">
          <h2 id="in-text">1. 본문 인용</h2>
          <p>PSG 본문 인용은 괄호 안에 저자와 연도를 표시합니다. 성만 쓰고 저자와 연도 사이에 쉼표를 넣지 않습니다.</p>
          <Table
            head={['유형', 'PSG 형식']}
            rows={[
              ['저자 1명', '(Smith 2024)'],
              ['저자 2명', '(Smith and Lee 2024)'],
              ['저자 3명', '(Smith, Lee, and Wang 2024)'],
              ['저자 4명 이상', '(Smith et al. 2024)'],
              ['페이지 번호 포함', '(Smith 2024, 25)'],
              ['페이지 범위', '(Smith 2024, 25–27)'],
              ['여러 출처', '(Chen 2021; Kim 2022; Smith 2024)'],
              ['연도 없음', '(Smith n.d.)'],
              ['같은 저자, 같은 연도', '(Smith 2024a, 2024b)'],
            ]}
          />
        </section>

        <section aria-labelledby="reference-list">
          <h2 id="reference-list">2. 참고문헌 목록 형식</h2>

          <h3>학술지 논문</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First, and First Last. Year. &ldquo;Title.&rdquo; Journal Vol, no. Issue: Pages. https://doi.org/…</code></p>
          <Example intext="(Smith, Lee, and Wang 2024)">
            Smith, John A., Helen K. Lee, and Ming Wang. 2024. &ldquo;Artificial Intelligence and Administrative
            Reform in Local Government.&rdquo; <em>Journal of Public Governance and Society</em> 12, no. 2: 45–63.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>논문 번호(페이지 범위 없음)</h3>
          <Example intext="(Chen and Park 2023)">
            Chen, Li, and Sungho Park. 2023. &ldquo;Digital Learning Anxiety among University Students.&rdquo;{' '}
            <em>Educational Psychology Review</em> 35, no. 2: Article 108. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>도서</h3>
          <p style={{ overflowWrap: 'anywhere' }}><code>Last, First. Year. Book Title: Subtitle. Place: Publisher.</code></p>
          <Example intext="(Giddens 1991)">
            Giddens, Anthony. 1991. <em>Modernity and Self-Identity: Self and Society in the Late Modern Age.</em>{' '}
            Stanford: Stanford University Press.
          </Example>

          <h3>도서의 장</h3>
          <Example intext="(Lee 2022, 60)">
            Lee, Hyun K. 2022. &ldquo;Artificial Intelligence in Public Administration.&rdquo; In <em>Digital
            Governance in Asia</em>, edited by John Smith and Robert Brown, 55–78. Singapore: Springer.
            https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>웹페이지</h3>
          <Example intext="(Panorama Scholarly Group 2026)">
            Panorama Scholarly Group. 2026. &ldquo;Publication Ethics.&rdquo; Accessed June 24, 2026.
            https://example.com/publication-ethics
          </Example>

          <h3>정부 또는 기관 보고서</h3>
          <Example intext="(Ministry of Education 2024)">
            Ministry of Education. 2024. <em>Annual Report on Higher Education Development.</em> Seoul:
            Ministry of Education. https://example.gov/report
          </Example>

          <h3>중국어 자료</h3>
          <p>원어 제목 뒤에 영어 번역을 대괄호로 표시합니다. 저자명은 로마자(병음)로 표기합니다.</p>
          <Example intext="(Wang and Li 2023)">
            Wang, Ming, and Hua Li. 2023. &ldquo;数字治理背景下的公共服务改革 [Public Service Reform in the
            Context of Digital Governance].&rdquo; <em>公共行政研究 [Public Administration Research]</em> 15,
            no. 2: 45–58. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>한국어 자료</h3>
          <Example intext="(Kim 2024)">
            Kim, Minsoo. 2024. &ldquo;공공기관의 디지털 전환과 조직성과 [Digital Transformation and
            Organizational Performance in Public Institutions].&rdquo; <em>한국행정학보 [Korean Public
            Administration Review]</em> 58, no. 1: 101–125. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>데이터셋</h3>
          <Example intext="(Lee 2024)">
            Lee, Sungho. 2024. <em>Survey Data on Digital Public Service Satisfaction in South Korea.</em>{' '}
            Data set. Zenodo. https://doi.org/10.xxxx/xxxxx
          </Example>

          <h3>소프트웨어 / GitHub 저장소</h3>
          <Example intext="(Chen 2024)">
            Chen, Li. 2024. <em>OJS Reference Checker.</em> Source code. GitHub.
            https://github.com/example/ojs-reference-checker
          </Example>

          <h3>AI 도구</h3>
          <Example intext="(OpenAI 2026)">
            OpenAI. 2026. <em>ChatGPT.</em> Large language model. https://chat.openai.com/
          </Example>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">3. 고정 규칙</h2>
          <Table
            head={['요소', 'PSG 규칙']}
            rows={[
              ['본문 인용 방식', '괄호 안에 저자와 연도 표시, 저자와 연도 사이에 쉼표 없음'],
              ['연도 위치', '참고문헌 목록에서 저자 뒤, 괄호 없음'],
              ['같은 저자, 같은 연도', '참고문헌 목록과 본문 인용의 연도에 제목순으로 a, b, c를 붙임(2024a, 2024b)'],
              ['연도 없음', '연도 대신 n.d. 표기'],
              ['논문 제목', '둥근 따옴표 “ ” 사용, 마침표는 닫는 따옴표 안에 표기'],
              ['도서, 보고서, 데이터셋, 소프트웨어 제목', '기울임꼴, 따옴표 없음, 마침표로 끝냄'],
              ['학술지명', '기울임꼴. 일반 텍스트로 복사할 때는 표시하지 않음'],
              ['권과 호', '12, no. 2'],
              ['페이지 범위', '45–63(하이픈이 아닌 엔 대시)'],
              ['논문 번호', 'Article 108(페이지 범위 대신 표기)'],
              ['DOI 형식', '반드시 https://doi.org/… 형식'],
              ['DOI 또는 URL 뒤', '마침표 없음'],
              ['다국어 제목', '원어 제목 + 대괄호 안의 [영어 번역]'],
              ['저자 연결어', 'and(& 사용 안 함)'],
              ['본문 인용의 저자 4명 이상', '첫 저자의 성 + et al.(et al. 앞에 쉼표 없음)'],
              ['저자 표기(첫 번째)', 'Last, First(성, 이름 순)'],
              ['저자 표기(그 외)', 'First Last(이름, 성 순)'],
            ]}
          />
        </section>

        <section aria-labelledby="batch">
          <h2 id="batch">4. 일괄 변환</h2>
          <p>
            <Link href={L('/cite/')}>인용 생성기</Link>는 참고문헌 100건 이상을 한 번에 PSG 형식으로 변환합니다(최대 1,000건). DOI를 한 줄에 하나씩 붙여 넣거나, APA, AMA, MLA, Chicago, IEEE, Harvard 또는 GB/T 형식의 참고문헌 목록을 붙여 넣거나, BibTeX, RIS 또는 CSL JSON 파일을 열 수 있습니다. DOI는 Crossref에서 일괄 조회하고 OpenAlex를 대체 출처로 사용합니다. DOI가 없는 참고문헌은 제목으로 대조하며, DOI로 확인되지 않은 결과에는 확인이 필요하다고 표시합니다. 한 번에 변환한 목록에서 저자와 연도가 같은 문헌에는 제목순으로 연도에 a, b, c를 붙이며, 참고문헌과 본문 인용에 모두 적용합니다. 결과는 알파벳순으로 정렬하거나 복사 또는 다운로드할 수 있습니다.
          </p>
        </section>

        <section aria-labelledby="definition">
          <h2 id="definition">5. 공식 정의</h2>
          <div className="callout">
            <p>
              <strong>PSG 형식</strong>은 Panorama Scholarly Group의 공식 저자-연도 인용 형식입니다. Chicago 방식의 저자-연도 구조, APA를 참고한 디지털 메타데이터 관행, 그리고 DOI 표준화, 다국어 참고문헌, 데이터셋, 소프트웨어, AI 도구 및 참고문헌 진실성에 관한 PSG 고유의 규칙을 사용합니다.
            </p>
          </div>
        </section>

        <p className="text-[14px]" style={{ marginTop: '2.5rem' }}>
          <Link href={L('/cite/')}>인용 생성기</Link> · <Link href={L('/editorial-policy/')}>편집 정책</Link> · <Link href={L('/about/')}>POSI 소개</Link>
        </p>
      </div>
    </div>
  )
}
