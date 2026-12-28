import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { RANKING_SNAPSHOT, RANKING_VERSION, PNCI_VERSION, ZONES_EDITION_VERSION, EVALUATION_EDITION_VERSION, getRankings } from '@/lib/rankings'
import { AJR_RATING_SCALE, PQF_STATUS_BANDS, RANKING_THRESHOLDS, ajrRatingRange } from '@/lib/evaluation/rules'
import { localizedHref } from '@/i18n/alternates'
import { formatMonth } from '@/i18n/format'
import { PQF_STATUS, ZONE_SHARE } from '@/i18n/pages/ko/terms'

export const meta = {
  title: '평가 방법론',
  description: 'POSI 학술지 평가 체계: PQF 핵심 컬렉션 등재 자격, AJR 생애 주기 등급, PCI·PNCI·PCS 인용 지표, 그리고 인용 사분위와 POSI Zone을 포함한 PNCI 기반 인용 순위.',
}

const L = (p: string) => localizedHref('ko', p)

const CONTENTS: [string, string][] = [
  ['architecture', 'POSI 평가 체계'],
  ['pqf', '핵심 컬렉션 등재 자격 — PQF'],
  ['ajr', '학술지 생애 주기 평가 — AJR'],
  ['indicators', '인용 지표'],
  ['ranking', '인용 순위 산정 방법'],
  ['percentiles', '인용 백분위'],
  ['quartiles', '인용 사분위'],
  ['zones', 'POSI Zone'],
  ['minimum', '최소 데이터 요건'],
  ['ties', '동점'],
  ['provisional', '잠정 순위'],
  ['subjects', '분야 지정'],
  ['snapshots', '순위 스냅샷'],
  ['versions', '버전 관리'],
  ['limitations', '한계'],
]

const ZONE_METHOD: Record<number, string> = { 1: '상위 5%', 2: '상위 5번째~20번째 백분위', 3: '상위 20번째~50번째 백분위', 4: '하위 50%' }

export function Page() {
  const { year } = getRankings()
  const t = RANKING_THRESHOLDS
  return (
    <div>
      <PageHeader locale="ko" title="평가 방법론" crumbs={[{ label: 'POSI', href: L('/') }, { label: '소개', href: L('/about/') }, { label: '평가 방법론' }]}>
        <p className="max-w-[70ch]">
          POSI가 학술지를 평가하는 방법을 설명합니다. 핵심 컬렉션 등재 자격, 생애 주기 등급, 인용 지표, 사분위와 Zone을 포함한 주제별 인용 순위를 다룹니다. 계산식, 기준값 및 버전은 이 페이지에 공개하며 학술지 페이지에는 결과만 표시합니다.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ko" />

      <div className="doc">
        <section aria-labelledby="architecture">
          <h2 id="architecture">1. POSI 평가 체계</h2>
          <p>
            POSI는 다섯 개의 독립된 층위로 학술지를 평가합니다(<code>{EVALUATION_EDITION_VERSION}</code>). 각 층위는 하나의 질문에 답하고 고유한 용어를 사용하며, 다른 층위의 입력값이 되거나 다른 이름으로 바뀌지 않습니다.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>층위</th><th>질문</th><th>공개 형식</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">PQF</td><td className="text-[15px]">학술지가 핵심 컬렉션에 등재되거나 계속 남을 수 있는가?</td><td className="text-[15px]">0~100점의 점수와 자격 상태</td></tr>
                <tr><td className="font-medium whitespace-nowrap">AJR</td><td className="text-[15px]">학술지의 생애 주기와 출판 발전 수준은 어느 정도인가?</td><td className="text-[15px]">AJR 점수 0~100 및 AJR 등급 A+~D</td></tr>
                <tr><td className="font-medium whitespace-nowrap">PCI, PNCI, PCS</td><td className="text-[15px]">인용 근거는 무엇을 보여 주는가?</td><td className="text-[15px]">인용 지표</td></tr>
                <tr><td className="font-medium whitespace-nowrap">인용 순위</td><td className="text-[15px]">학술지는 PSC 분야 내에서 몇 위인가?</td><td className="text-[15px]">PNCI에 따른 인용 순위, 인용 백분위 및 인용 사분위 C-Q1~C-Q4</td></tr>
                <tr><td className="font-medium whitespace-nowrap">POSI Zone</td><td className="text-[15px]">같은 순위를 POSI가 선별적으로 구분한 구간</td><td className="text-[15px]">같은 백분위에 따른 Zone 1~Zone 4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            PQF는 순위가 아닙니다. AJR은 사분위가 아닙니다. PCS는 어떤 순위도 결정하지 않습니다. PNCI가 주제별 공식 순위의 지표이며, 인용 사분위는 그 백분위를 25점 단위로 나눈 표준 구분이고, POSI Zone은 같은 백분위를 선별적으로 나눈 구분입니다. Q1~Q4는 인용 사분위에만 사용하며 C-Q1~C-Q4로 표시합니다.
          </p>
        </section>

        <section aria-labelledby="pqf">
          <h2 id="pqf">2. 핵심 컬렉션 등재 자격 — PQF</h2>
          <p>
            POSI Quality Framework는 여섯 가지 요소(투명성, 메타데이터 품질, 편집 거버넌스, 기술적 발견 가능성, 인용 가시성, 연구 진실성)를 100점 만점으로 평가합니다(<Link href={L('/pqf/')}>PQF 페이지</Link> 및 <Link href={L('/editorial-policy/#certification')}>편집 정책</Link> 참조). 결과는 자격 상태로 나타냅니다.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>PQF 점수</th><th>상태</th></tr></thead>
              <tbody>
                {PQF_STATUS_BANDS.map(([s, min], i) => (
                  <tr key={s}><td className="font-mono text-[14px] whitespace-nowrap">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p><strong>PQF는 자격 및 품질 체계에 관한 평가입니다. 인용 순위 지표가 아니며 인용 사분위나 POSI Zone을 결정하지 않습니다.</strong> PQF는 필터(예: PQF ≥ 70)로 사용할 수 있으나 학술지의 정렬 기준으로 사용하지 않습니다.</p>
        </section>

        <section aria-labelledby="ajr">
          <h2 id="ajr">3. 학술지 생애 주기 평가 — AJR</h2>
          <p>
            AJR은 첫 발행 후 경과한 개월 수에 따른 생애 주기 단계별로 학술지를 평가합니다. 핵심 컬렉션 학술지에 대해서만 공개하며 다른 학술지에는 AJR을 표시하지 않습니다.
          </p>
          <ul>
            <li><strong>관찰 기간</strong>, 0~11개월: 평가하기에 이르며 점수가 없습니다.</li>
            <li><strong>AJR-E</strong>(초기 단계 학술지 평가), 12~59개월.</li>
            <li><strong>AJR-M</strong>(성숙 단계 학술지 평가), 60개월 이상.</li>
          </ul>
          <p>각 모델은 0~100점의 AJR 점수와 AJR 등급을 산출합니다.</p>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>AJR 점수</th><th>AJR 등급</th></tr></thead>
              <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            <strong>AJR 등급은 절대적인 생애 주기 등급입니다. 인용 사분위가 아니며 주제 내 상대 순위로 해석해서는 안 됩니다.</strong> 등급은 점수만으로 정합니다. 이전의 E-Q 및 M-Q 사분위는 철회되었으며 등급으로 변환하지 않습니다. <Link href={L('/ratings/')}>AJR 등급</Link>을 참조하십시오.
          </p>
        </section>

        <section aria-labelledby="indicators">
          <h2 id="indicators">4. 인용 지표</h2>
          <h3 id="pci">PCI — POSI Citation Impact</h3>
          <p>
            출처의 인용 성과 지표입니다. 2년의 출판 기간에 발행된 학술지의 인용 가능 문헌이 받은 문헌당 인용 수로, OpenAlex 데이터를 사용합니다(<code>PCI-1.0</code>). PCI는 분야별로 정규화하지 않으며 분야 간에 비교하지 않습니다. PCI는 핵심 컬렉션 지표로 핵심 컬렉션 학술지에 대해서만 제공하며, 색인 등재 학술지에는 없습니다.
          </p>
          <h3 id="pnci">PNCI — POSI Normalized Citation Indicator</h3>
          <p>주된 순위 지표입니다. 각 적격 문헌의 인용 수를 비슷한 문헌의 기대 인용 수로 나눕니다.</p>
          <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
          <ul>
            <li><em>C<sub>i</sub></em>: 문헌 <em>i</em>의 인용 수. <em>n</em>: 학술지의 적격 문헌 수.</li>
            <li><em>E</em>: PSC 분야, 출판 연도 및 문헌 유형이 같은 모든 적격 문헌의 평균 인용 수. 해당 집단의 문헌이 50건 미만이면 분야와 출판 연도만 사용합니다.</li>
            <li>1.00은 비교 집단의 평균이며, 1보다 크면 평균 이상, 작으면 평균 이하입니다.</li>
            <li>대상 문헌: 지표 연도 이전의 완전한 4개 연도에 발행된 인용 가능 문헌이며 Crossref 인용 수를 사용합니다(<code>{PNCI_VERSION}</code>).</li>
          </ul>
          <h3 id="pcs">PCS — POSI Citation Score</h3>
          <p>
            독립적인 보조 인용 지표입니다. 지표 연도 이전의 완전한 4개 연도({year}년의 경우 {year - 4}~{year - 1}년)에 발행된 학술지의 인용 가능 문헌이 Crossref에서 받은 평균 인용 수입니다(<code>PCS-1.0</code>). Crossref에 문헌이 없는 학술지(Zenodo의 학술지처럼 DOI가 DataCite에 등록된 경우)는 DataCite의 레코드와 인용 수로 산출합니다. 이 경우 PCS에 출처를 명시하며, Crossref 기반 PCS와 직접 비교할 수 없습니다. 논문 일부는 Crossref에, 일부는 DataCite에 등록한 학술지는 두 출처를 합산하며 각 논문은 한 번만 집계합니다. <strong>PCS는 보조 인용 지표이며 POSI의 공식 인용 순위, 인용 백분위, 인용 사분위 또는 POSI Zone을 결정하지 않습니다.</strong>
          </p>
          <p>
            PCI, PNCI 및 PCS는 나란히 표시하며 평균을 내지 않습니다. 총 인용 수는 설명을 위한 것이며 순위를 결정하지 않습니다. 각 지표의 자세한 내용은 <Link href={L('/pci/')}>인용 지표</Link> 페이지를 참조하십시오.
          </p>
        </section>

        <section aria-labelledby="ranking">
          <h2 id="ranking">5. 인용 순위 산정 방법</h2>
          <p><strong>인용 사분위와 POSI Zone은 적격 PSC 분야 내 PNCI 백분위를 바탕으로 합니다.</strong></p>
          <ol>
            <li>비교 집단은 하나의 PSC 분야에서 최소 데이터 요건(§ 9)을 충족하는 학술지입니다. 서로 다른 분야는 합산하지 않습니다.</li>
            <li>반올림하지 않은 PNCI가 높은 순으로 학술지를 정렬합니다.</li>
            <li>인용 순위는 그 순서에서의 위치이며, 동점 학술지는 같은 순위를 갖습니다(§ 10).</li>
          </ol>
        </section>

        <section aria-labelledby="percentiles">
          <h2 id="percentiles">6. 인용 백분위</h2>
          <p>학술지 <em>N</em>종의 집단에서 <em>r</em><sub>start</sub>부터 <em>r</em><sub>end</sub>까지의 위치를 차지하는 동점 학술지에 대해 다음과 같이 계산합니다.</p>
          <p className="formula">r<sub>mid</sub> = (r<sub>start</sub> + r<sub>end</sub>) / 2 &nbsp;&nbsp; percentile = 100 × (N − r<sub>mid</sub> + 0.5) / N</p>
          <p>백분위는 전체 정밀도로 저장하고 0~100으로 제한하며 소수점 첫째 자리까지 표시합니다.</p>
        </section>

        <section aria-labelledby="quartiles">
          <h2 id="quartiles">7. 인용 사분위</h2>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>백분위</th><th>인용 사분위</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ 75</td><td>C-Q1</td></tr>
                <tr><td className="font-mono text-[14px]">50 이상 75 미만</td><td>C-Q2</td></tr>
                <tr><td className="font-mono text-[14px]">25 이상 50 미만</td><td>C-Q3</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; 25</td><td>C-Q4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            C는 Citation(인용)을 뜻하며 POSI의 사분위를 다른 서비스의 사분위와 구분하기 위한 표시입니다. 사분위는 백분위에 따라 정하므로 각 사분위가 항상 분야의 정확히 25%를 차지하지는 않습니다.
          </p>
        </section>

        <section aria-labelledby="zones">
          <h2 id="zones">8. POSI Zone</h2>
          <p>POSI Zone은 같은 백분위를 순위의 상위부터 구분합니다.</p>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <thead><tr><th>백분위</th><th>Zone</th><th>순위 내 비율</th></tr></thead>
              <tbody>
                {([[1, '≥ 95'], [2, '80 이상 95 미만'], [3, '50 이상 80 미만'], [4, '< 50']] as const).map(([z, p]) => (
                  <tr key={z}><td className="font-mono text-[14px]">{p}</td><td className="font-medium">Zone {z} · {ZONE_SHARE[z]}</td><td className="text-[15px]">{ZONE_METHOD[z]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Zone은 사분위와 독립적이므로 C-Q1 학술지가 Zone 1, 2 또는 3에 속할 수 있습니다. 공식 Zone은 순위 학술지가 {t.categoryOfficialZone}종 이상인 분야에만 부여합니다(§ 9). 적용 규칙은 <code>{ZONES_EDITION_VERSION}</code>이며, 이전의 PCS 기반 시범 운영(<code>POSI-ZONES-1.0</code>)은 철회되었습니다.
          </p>
        </section>

        <section aria-labelledby="minimum">
          <h2 id="minimum">9. 최소 데이터 요건</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>요건</th><th>공식</th><th>미충족 시</th></tr></thead>
              <tbody>
                <tr><td>적격 인용 가능 문헌</td><td className="text-[15px]">출판 연도 {t.officialPublicationYears}개 이상에 걸쳐 {t.officialItems}건 이상</td><td className="text-[15px]">{t.provisionalItems}~{t.officialItems - 1}건이거나 단일 연도: 잠정. {t.provisionalItems}건 미만: 데이터 부족(12개월 미만 학술지는 관찰 기간)</td></tr>
                <tr><td>인용 데이터 범위</td><td className="text-[15px]">적격 문헌의 {t.minCoverage * 100}% 이상에서 인용 데이터 확보</td><td className="text-[15px]">인용 데이터 범위 불완전: 순위 없음</td></tr>
                <tr><td>PSC 분야</td><td className="text-[15px]">신뢰도가 높거나 편집자가 확인한 분야이며 다학제가 아님</td><td className="text-[15px]">PNCI는 표시, 순위 없음</td></tr>
              </tbody>
            </table>
          </div>
          <p>분야별 공개 내용은 순위 학술지 수 <em>N</em>에 따라 달라집니다.</p>
          <div className="ledger-scroll max-w-[620px]">
            <table className="ledger">
              <thead><tr><th>N</th><th>순위, 백분위, 인용 사분위</th><th>POSI Zone</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ {t.categoryOfficialZone}</td><td>공개</td><td>공식</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryProvisionalZone}–{t.categoryOfficialZone - 1}</td><td>공개</td><td>잠정</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryQuartile}–{t.categoryProvisionalZone - 1}</td><td>공개</td><td>없음</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; {t.categoryQuartile}</td><td>비공개(PNCI만 표시): 분야 규모 미달</td><td>없음</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            학술지의 나이는 인용 순위를 결정하지 않습니다. 신생 학술지도 이 요건을 충족하면 순위를 매기며, 생애 주기 단계를 함께 표시합니다.
          </p>
        </section>

        <section aria-labelledby="ties">
          <h2 id="ties">10. 동점</h2>
          <p>
            PNCI가 같은 학술지는 같은 순위(1, 2, 2, 4)와 같은 중간 순위 백분위를 가지므로 사분위와 Zone도 같습니다. 학술지명, ISSN, 날짜 또는 레코드 번호로 동점을 가르지 않습니다.
          </p>
        </section>

        <section aria-labelledby="provisional">
          <h2 id="provisional">11. 잠정 순위</h2>
          <p>
            잠정 순위(적격 문헌 {t.provisionalItems}~{t.officialItems - 1}건 또는 단일 출판 연도의 문헌)에는 &ldquo;잠정&rdquo;으로 표시된 순위, 백분위 및 사분위(예: 잠정 C-Q2)가 있으며 Zone은 없습니다. 잠정 학술지도 분야 내 위치를 유지하므로, 공식 학술지의 백분위는 잠정 학술지의 표시 여부에 영향을 받지 않습니다.
          </p>
        </section>

        <section aria-labelledby="subjects">
          <h2 id="subjects">12. 분야 지정</h2>
          <p>
            각 학술지에는 <Link href={L('/subjects/')}>POSI 주제 분류</Link>(PSC)의 주 분야 하나를 지정합니다. PSC는 6개 대분야와 42개 분야로 이루어지며, 고정된 대응표를 통해 학술지의 OpenAlex 주제로 산출합니다.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>지정</th><th>규칙</th><th>순위 대상</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">높은 신뢰도</td><td className="text-[15px]">1순위 분야가 학술지 주제 비중의 35% 이상이면서 차순위 분야의 1.5배 이상이고, 문헌이 50건 이상인 경우.</td><td>예</td></tr>
                <tr><td className="font-medium whitespace-nowrap">잠정</td><td className="text-[15px]">1순위 분야가 있으나 문헌이 50건 미만이거나 뚜렷한 차이가 없는 경우.</td><td>아니요</td></tr>
                <tr><td className="font-medium whitespace-nowrap">다학제</td><td className="text-[15px]">우세한 분야와 대분야가 없는 경우.</td><td>아니요</td></tr>
                <tr><td className="font-medium whitespace-nowrap">미분류</td><td className="text-[15px]">주제 데이터가 없는 경우.</td><td>아니요</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            편집자가 확인한 주 분야가 우선합니다. 확인은 분류가 올바른지를 기록하는 것이며, 사분위가 더 좋아지는 분야로 학술지를 옮기지 않습니다.
          </p>
        </section>

        <section aria-labelledby="snapshots">
          <h2 id="snapshots">13. 순위 스냅샷</h2>
          <p>
            학술지 색인은 Crossref와 OpenAlex 데이터를 ISSN으로 병합하여 구축하고 매일 갱신합니다. 인용 데이터는 주기적으로 수집하며, 각 주기마다 모든 색인 학술지의 PCS와 PNCI를 산출하고 스냅샷 날짜가 명시된 인용 순위판을 발행합니다. 모든 순위에는 산출에 사용한 스냅샷과 모델을 명시하며, 발행된 판을 다시 계산하여 바꾸지 않습니다.{' '}
            {RANKING_SNAPSHOT ? <>현재 스냅샷: {formatMonth('ko', RANKING_SNAPSHOT)}({RANKING_SNAPSHOT}).</> : <>첫 번째 PNCI-1.0 판은 아직 발행되지 않았습니다.</>}
          </p>
        </section>

        <section aria-labelledby="versions">
          <h2 id="versions">14. 버전 관리</h2>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <tbody>
                {[
                  ['평가 체계', EVALUATION_EDITION_VERSION],
                  ['인용 순위', RANKING_VERSION],
                  ['PNCI', PNCI_VERSION],
                  ['POSI Zone', ZONES_EDITION_VERSION],
                  ['AJR', '2026년 10월 재평가부터 AJR-E-1.2, AJR-M-1.2 및 Evidence Coverage EC-1.1(이전 등급: AJR-E-1.1, AJR-M 등급은 이전에 공개된 바 없음), 등급 척도 AJR-RATING-1.0'],
                  ['PQF', 'PQF v1.0'],
                  ['PCI, PCS', 'PCI-1.0, PCS-1.0'],
                  ['주제 대응표', 'PSC-CROSSWALK-0.3'],
                ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="font-mono text-[14px]">{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p>
            계산식이나 기준값이 바뀌면 새 버전으로 하고 <Link href={L('/announcements/')}>소식</Link>에 공지합니다. 폐지된 항목: PCS 기반 사분위(PCS-Q), 생애 주기 사분위(E-Q, M-Q) 및 PCI 기반 Citation Q. 출처와 검증은 <Link href={L('/docs/provenance/')}>출처 추적</Link>을 참조하십시오.
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2 id="limitations">15. 한계</h2>
          <ul>
            <li>인용 지표는 인용 성과를 측정하며 학술적 질의 모든 측면을 측정하지 않습니다.</li>
            <li>인용 관행은 분야마다 다릅니다.</li>
            <li>PNCI는 학문 분야 및 데이터베이스 수록 범위의 차이를 줄이지만 완전히 없앨 수는 없습니다.</li>
            <li>신생 학술지나 소규모 학술지는 추정치가 불안정할 수 있습니다. 따라서 POSI는 최소 표본, 데이터 범위 및 분야 규모 요건을 적용합니다.</li>
            <li>순위는 하나의 스냅샷 시점에서 학술지를 설명합니다. 개별 논문이나 연구자를 평가하지 않습니다. <Link href={L('/responsible-use/')}>책임 있는 이용</Link>을 참조하십시오.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
