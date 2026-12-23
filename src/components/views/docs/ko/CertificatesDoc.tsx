import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { MAX_DOIS } from '@/lib/certificate'
import { ZONES_VERSION } from '@/lib/zones'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '증명서 작동 방식',
  description: 'POSI 색인 증명서가 증명하는 내용, 번호를 산출하는 방법 및 서버 없이 검증하는 방법.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div className="max-w-[820px]">
      <PageHeader locale="ko" title="증명서 작동 방식" crumbs={[{ label: '문서', href: L('/docs/') }, { label: '증명서' }]}>
        <p>
          색인 증명서는 특정 문헌이 Panorama Open Scholarly Index에 색인되어 있음과 각 문헌이 핵심 컬렉션 학술지에 게재되었는지를 증명합니다. 무료로 즉시 발급됩니다. <Link href={L('/certificate/')} className="tlink">증명서 발급</Link>
        </p>
      </PageHeader>

      <div className="doc">
        <h2 style={{ marginTop: 0 }}>POSI의 색인 대상</h2>
        <p>
          POSI는 Crossref 또는 DataCite에 DOI가 등록되었거나 OpenAlex에 출처 레코드가 있는 모든 학술지를 색인합니다. 각 DOI는 doi.org에 표시된 등록 기관에서 확인합니다. 문헌은 다음 중 하나에 해당할 때 색인된 것으로 봅니다. Crossref에 학술지 ISSN이 있는 학술지 논문으로 등록된 경우, DataCite(Zenodo DOI의 경우 Zenodo)에 ISSN이 있는 학술지의 논문으로 등록된 경우, 또는 이에 해당하지 않더라도 OpenAlex에 학술지를 출처로 하여 기록된 경우입니다. 도서, 도서의 장, 데이터셋 및 프리프린트는 학술지 문헌이 아니므로 증명 대상이 아니며, 레코드에 학술지 ISSN이 없는 논문도 마찬가지입니다.
        </p>
        <p>
          Google Scholar는 공개 API를 제공하지 않고 자동 조회를 허용하지 않으므로 확인 절차에 포함할 수 없습니다. 확인 결과에는 각 문헌의 Google Scholar 검색 링크가 제공되어 직접 확인할 수 있습니다.
        </p>
        <p>
          색인된 학술지 중 인증을 신청하고 PQF 편집 평가를 통과한 학술지가 <Link href={L('/core-collection/')}>핵심 컬렉션</Link>을 구성합니다. 증명서에는 각 문헌의 학술지 상태가 <strong>Core Collection</strong>(핵심 컬렉션) 또는 <strong>Indexed</strong>(색인 등재)로 표시됩니다.
        </p>

        <h2>증명서의 내용</h2>
        <ul>
          <li>증명서 번호, 발급일 및 확인에 사용한 데이터 스냅샷.</li>
          <li>발급하는 사람이 입력한 그대로의 신청인, 소속 및 용도. 이 정보는 검증하지 않습니다.</li>
          <li>색인된 각 문헌의 제목, 저자, 학술지, 권, 호, 페이지, 연도, DOI, ISSN, 색인 근거가 된 등록기관, 등록 번호, 학술지 상태 및 발급일 기준 등록기관 인용 수.</li>
          <li>검증용 QR 코드와 주소.</li>
        </ul>
        <p>한 번에 DOI를 최대 {MAX_DOIS}개까지 확인할 수 있습니다. 색인되지 않은 DOI는 개수만 표시하고 목록에는 싣지 않습니다. 증명서는 영어로 발급합니다.</p>

        <h2>번호 산출 방법</h2>
        <p>
          <strong>증명서 번호</strong>(<code>PC-XXXX-XXXX-XXXX</code>)는 <code>POSI-CERT-2|date of issue|snapshot|DOIs</code>에 대한 SHA-256 값의 앞 16진수 12자리이며, DOI는 소문자로 바꾸어 정렬합니다. <strong>등록 번호</strong>(<code>POSI-A-XXXXX-XXXXX</code>)는 소문자로 바꾼 DOI에 대한 SHA-256 값의 앞 16진수 10자리이므로, 학술지에 변동이 있더라도 문헌의 등록 번호는 바뀌지 않습니다. 두 번호 모두 결정론적으로 산출되어 누구나 다시 계산할 수 있습니다. 코드는 <code>src/lib/certificate.ts</code>에 있습니다.
        </p>

        <h2>검증 방식</h2>
        <p>검증은 발급된 증명서의 등록부에 의존하지 않으며, 증명서의 내용에서 다시 산출합니다.</p>
        <ul>
          <li>링크에 있는 발급일, 스냅샷 및 DOI 목록으로 증명서 번호를 다시 계산합니다. 일치하지 않으면 증명서가 변경된 것입니다.</li>
          <li>모든 DOI를 Crossref, DataCite, Zenodo, OpenAlex 및 현재 POSI 색인과 다시 대조합니다. 학술지가 핵심 컬렉션에서 제외되는 등 발급 이후의 변경 사항을 표시합니다.</li>
        </ul>
        <p>
          사실 관계를 매번 다시 확인하므로, 색인되지 않은 문헌이 색인되었다고 주장하는 증명서는 누가 만들었든 검증에 실패합니다. 인쇄된 이름과 용도는 링크에 포함되지 않으며 검증하지 않습니다. 증명서를 근거로 삼는 측은 신원을 별도로 확인해야 합니다.
        </p>

        <h2 id="zone-certificates">Zone 증명서</h2>
        <p>
          <Link href={L('/certificate/zone/')}>Zone 증명서</Link>는 현재 인용 순위에서 학술지의 <Link href={L('/methodology/#zones')}>POSI Zone</Link>, 즉 PSC 주제 분야 내 PNCI 백분위가 속한 구간을 증명합니다(Zone 1: 상위 5%, Zone 2: 상위 5~20%, Zone 3: 상위 20~50%, Zone 4: 하위 50%). <strong>공식</strong> Zone이 있는 모든 학술지(순위 학술지가 50종 이상인 분야에서 공식 순위를 받은 학술지)가 이용할 수 있으며, 학술지 프로필 페이지에서 신청 절차 없이 발급합니다.
        </p>
        <ul>
          <li>분야, Zone, 인용 순위, 분야 규모, 백분위 및 인용 사분위.</li>
          <li>학술지명, 출판사, ISSN, POSI ID 및 PNCI와 근거가 된 순위 스냅샷, 데이터 스냅샷, Zone 규칙(<code>{ZONES_VERSION}</code>).</li>
        </ul>
        <p>
          <strong>증명서 번호</strong>(<code>PZ-XXXX-XXXX-XXXX</code>)는 <code>POSI-ZONE-CERT-2|zone rule|date of issue|POSI ID|edition year|category|zone</code>에 대한 SHA-256 값의 앞 16진수 12자리입니다. 검증할 때 학술지의 현재 순위 레코드로 번호를 다시 계산합니다. 순위는 의도적으로 제외했으므로 Zone이 유지되는 동안 증명서가 유효하며, Zone이 바뀌거나 매년 12월 다음 연간판이 발행되어 판의 연도가 바뀌면 더 이상 검증되지 않습니다. 코드는 <code>src/lib/zone-certificate.ts</code>에 있습니다.
        </p>
        <p>
          2026년 9월 28일 이전에 발급된 증명서는 폐지된 PCS 기반 시범 운영(<code>POSI-ZONES-1.0</code>, <code>POSI-ZONE-CERT-1</code>)의 Zone을 표시합니다. 해당 순위가 철회되었으므로 더 이상 검증되지 않습니다.
        </p>

        <h2>적절한 이용</h2>
        <p>
          증명서는 색인 상태나 순위상의 위치를 기록한 것이며, 문헌이나 학술지의 질에 대한 평가가 아닙니다. <Link href={L('/responsible-use/')}>책임 있는 이용</Link>을 참조하십시오.
        </p>
      </div>
    </div>
  )
}
