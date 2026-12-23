import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: '개인정보 처리방침',
  description: 'posi.panorama-sg.com의 개인정보 처리 방식: 쿠키 없는 방문 통계, 호스팅, 브라우저의 등록기관 요청, 이메일, 이용자의 권리 및 문의 방법.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="개인정보 처리방침" crumbs={[{ label: 'POSI', href: L('/') }, { label: '법적 고지' }, { label: '개인정보 처리방침' }]}>
        <p className="max-w-[68ch]">
          이 방침은 posi.panorama-sg.com(&ldquo;POSI&rdquo;)을 이용할 때 처리되는 개인정보의 항목, 목적, 기간, 제공받는 자 및 이용자의 권리를 설명합니다. 최종 갱신일: 2026년 12월 23일.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          이 번역문은 참고용입니다. 한국어 번역문과 <Link href="/privacy/">영어 원문</Link>이 다를 경우 영어 원문이 우선합니다.
        </p>

        <section aria-labelledby="controller">
          <h2 id="controller">1. 책임 주체</h2>
          <p>
            POSI는 홍콩특별행정구의 Panorama Scholarly Group Ltd.(&ldquo;당사&rdquo;)가 발행합니다. 당사는 홍콩 개인정보(프라이버시) 조례(제486장)상의 데이터 이용자이며, EU 및 영국 일반 개인정보 보호법(GDPR)상의 컨트롤러입니다. 개인정보 관련 문의: <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. 요약</h2>
          <ul>
            <li>계정 없이 POSI의 모든 기능을 이용할 수 있으며, 당사는 이용자의 신원을 묻지 않습니다.</li>
            <li>POSI는 자체 쿠키를 설정하지 않으며 광고, 사이트 간 추적 또는 방문자 프로파일링을 하지 않습니다.</li>
            <li>방문 수는 쿠키를 사용하지 않고 검색어를 기록하지 않는 Cloudflare Web Analytics로 집계합니다.</li>
            <li>문헌 검색 요청은 POSI를 거치지 않고 브라우저에서 공개 학술 등록기관으로 직접 전송됩니다.</li>
            <li>당사는 개인정보를 판매, 대여 또는 거래하지 않습니다.</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. 처리하는 정보와 목적</h2>

          <h3>3.1 방문 통계</h3>
          <p>
            POSI는 어떤 페이지가 이용되고 얼마나 빨리 열리는지 파악하기 위해 Cloudflare Web Analytics를 사용합니다. 페이지가 열리면 작은 스크립트가 페이지 경로, 이전 페이지, 브라우저 및 운영체제 유형, 화면 크기, 연결 정보에서 파악한 국가 및 페이지 로딩 시간을 전송합니다. 쿠키를 설정하거나 로컬 저장소를 사용하지 않고, 기기의 핑거프린트를 수집하지 않으며, 다른 사이트에서 이용자를 추적하지 않습니다. 검색어가 포함되는 페이지 주소의 쿼리 부분은 전송하지 않습니다. 당사는 집계된 수치로만 결과를 확인하며 개인을 식별하는 데 사용하지 않습니다.
          </p>

          <h3>3.2 호스팅 및 보안</h3>
          <p>
            POSI는 Cloudflare를 통해 제공됩니다. Cloudflare는 페이지를 전송하고 사이트를 악용으로부터 보호하기 위해 IP 주소, 요청 주소, 시각 및 브라우저 유형과 같은 표준 연결 정보를 처리합니다. 사람과 자동화된 트래픽을 구분해야 하는 경우 Cloudflare가 꼭 필요한 보안 쿠키를 설정할 수 있습니다. POSI 자체는 서버 로그를 보관하지 않습니다.
          </p>

          <h3>3.3 브라우저에 보관되는 정보</h3>
          <p>
            일부 정보는 이용자의 기기에만 저장되며 당사로 전송되지 않습니다. 밝은 테마 또는 어두운 테마 선택(로컬 저장소, 이용자가 지울 때까지)과, 같은 요청을 반복하지 않기 위한 최근 문헌 검색 결과(세션 저장소, 탭을 닫으면 삭제)가 이에 해당합니다. 저장한 문헌, 태그, 메모, 저장한 검색 및 검색 기록을 담은 연구 작업 공간은 브라우저(IndexedDB)에만 저장되며 POSI로 업로드되지 않습니다.
          </p>

          <h3>3.4 브라우저가 학술 등록기관에 보내는 요청</h3>
          <p>
            문헌 검색, 문헌 페이지, 인용 내보내기 및 증명서 확인 시 이용자의 요청은 POSI를 거치지 않고 브라우저에서 공개 서비스로 직접 전송됩니다. 각 서비스는 요청 내용과 IP 주소를 받으며 자체 개인정보 처리방침에 따라 처리합니다.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>서비스</th><th>용도</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex (api.openalex.org)</td><td className={td}>문헌 검색 및 세부 정보, 증명서 확인</td></tr>
                <tr><td className={td}>Crossref (api.crossref.org)</td><td className={td}>DOI 메타데이터 및 검색, 출판 후 업데이트 공지(정정, 철회), OpenAlex가 응답하지 않을 때의 대체 출처</td></tr>
                <tr><td className={td}>DataCite (api.datacite.org), Zenodo (zenodo.org)</td><td className={td}>Crossref 외의 기관에 등록된 DOI</td></tr>
                <tr><td className={td}>Europe PMC (www.ebi.ac.uk), Semantic Scholar (api.semanticscholar.org)</td><td className={td}>OpenAlex와 함께 이용하는 문헌 검색</td></tr>
                <tr><td className={td}>ROR (api.ror.org)</td><td className={td}>연구 기관 검색. 출판사 식별자 후보는 위의 OpenAlex에서 가져옵니다</td></tr>
                <tr><td className={td}>위 서비스 및 POSI 데이터 계층</td><td className={td}>서비스 상태 페이지는 연결 가능 여부를 확인하기 위해 브라우저에서 각 서비스로 최소한의 읽기 요청을 한 번씩 보내며, 이용자에 관한 내용은 포함하지 않습니다</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>DOI를 등록한 기관 확인</td></tr>
                <tr><td className={td}>Open Library (openlibrary.org), Google Books (googleapis.com)</td><td className={td}>ISBN으로 인용할 때의 도서 정보</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            학술지 검색, 학술지 프로필, 순위 및 평가 방법론 페이지는 POSI가 제공하며 이들 서비스에 연결하지 않습니다.
          </p>

          <h3>3.5 이용자가 당사에 보내는 정보</h3>
          <p>
            인증 신청, 정정 요청 및 기타 문의는 posi@panorama-sg.com으로 이메일을 통해 접수합니다. POSI에는 입력 내용을 저장하는 웹 양식이 없습니다. 당사는 이름, 이메일 주소, 소속 및 메시지를 요청을 처리하는 데에만 사용하며, 편집 사안의 경우 결정 기록을 보존하기 위해서도 사용합니다.
          </p>
          <p>
            증명서를 발급할 때 입력하는 이름, 소속 및 용도는 브라우저에서 증명서에 기재되며 당사로 전송되지 않습니다.
          </p>

          <h3>3.6 서지 메타데이터</h3>
          <p>
            문헌과 함께 표시되는 저자명, ORCID iD 및 소속은 출판사가 Crossref와 OpenAlex를 통해 공개한 메타데이터에서 가져옵니다. POSI는 학술 기록을 설명하기 위해 이를 표시합니다. 정정하려면 출판사나 등록기관에 문의하십시오. <Link href={L('/docs/data/#corrections')}>데이터 출처 및 이용</Link>을 참조하십시오. 당사에 문의하면 해당 출처를 안내합니다.
          </p>

          <h3 id="ai-assistant">3.7 AI 검색 도우미</h3>
          <p>
            AI 검색 도우미는 선택 기능이며, 이용자가 질문하기 전에는 작동하지 않습니다. 일일 한도 내에서 무료로 이용하거나 본인의 AI 서비스 API 키로 이용할 수 있습니다.
          </p>
          <p>
            무료 이용: 질문, 이전 대화 및 검색된 서지 기록(초록 포함)은 Cloudflare에 있는 POSI 서버를 거쳐 Cloudflare가 운영하는 AI 모델(Workers AI)로 전송됩니다. POSI는 이를 저장하지 않으며, <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare는 이를 AI 모델 학습에 사용하지 않습니다</a>. 일일 한도를 적용하기 위해 질문 횟수를 IP 주소와 날짜에서 생성한 코드로 식별하여 협정 세계시 0시까지 Cloudflare에 보관합니다.
          </p>
          <p>
            본인의 키 사용: 키는 이용자의 브라우저에만 저장됩니다. 기본적으로 세션 저장소에 보관되어 탭을 닫으면 삭제되고, 저장을 선택한 경우에는 삭제할 때까지 로컬 저장소에 보관됩니다. 키는 POSI로 전송되지 않습니다.
          </p>
          <p>
            본인의 키를 사용하는 경우, 질문하거나 검색 결과를 제출하면 브라우저가 키, 질문, 이전 대화 및 검색된 서지 기록(초록 포함)을 이용자가 선택한 서비스로 직접 전송합니다. 해당 서비스는 IP 주소도 받으며, 독립된 제공자로서 자체 개인정보 처리방침에 따라 이를 처리합니다.
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a>: 데이터를 중화인민공화국에 저장</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a>: 미국 소재</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a>: 미국 소재. ChatGPT, Gemini, Qwen, GLM에 대한 요청을 OpenAI, Google 또는 해당 모델을 운영하는 회사에 전달</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a>: 이용자의 거주 국가 밖에 데이터를 저장할 수 있음</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a>: 데이터를 중화인민공화국에 저장</li>
          </ul>
          <p>
            POSI는 위의 어떤 대화도 저장하지 않으며, 페이지를 새로 고치거나 사이트를 떠나면 대화는 사라집니다. 기밀 정보나 개인정보는 입력하지 마십시오.
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. 법적 근거</h2>
          <p>
            GDPR이 적용되는 경우, 당사는 공개 학술 색인을 운영·보호·개선할 정당한 이익(3.1, 3.2, 3.6 및 3.7항)과 이용자가 연락할 때 요청한 조치의 이행(3.5항)을 근거로 합니다. 기기 저장(3.3항)은 이용하는 기능에 꼭 필요한 범위로 제한합니다. 개인정보는 이러한 목적으로만 수집하며 다른 목적으로 사용하지 않습니다.
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. 보유 기간</h2>
          <ul>
            <li>방문 통계: Cloudflare가 자체 보존 규칙에 따라 제한된 기간 동안 집계된 형태로 보관합니다.</li>
            <li>연결 및 보안 데이터: 서비스를 제공하고 보호하는 데 필요한 기간에만 Cloudflare가 보관합니다.</li>
            <li>이메일: 요청을 처리하는 동안 보관하며, 이후에는 편집 결정을 증명하는 경우에만 보관합니다.</li>
            <li>브라우저 저장소: 이용자가 관리하며 브라우저 데이터를 지우면 삭제됩니다.</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. 제공받는 자</h2>
          <p>
            Cloudflare, Inc.는 데이터 처리 약관에 따라 호스팅, 보안 및 방문 통계를 위한 서비스 제공자 역할을 합니다. 이메일 제공업체는 이용자가 보낸 메시지를 저장합니다. 그 밖에는 법률이 요구하는 경우에만 개인정보를 공개합니다. 3.4항의 등록기관은 독립된 제공자로서 이용자의 브라우저에서 직접 요청을 받습니다. AI 검색 도우미를 이용하는 경우 이용자가 선택한 서비스(3.7항)도 마찬가지입니다.
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. 국외 이전</h2>
          <p>
            Cloudflare는 전 세계 네트워크를 운영하므로 데이터가 홍콩 및 이용자의 국가 밖에서 처리될 수 있습니다. GDPR이 적용되는 경우 이러한 이전은 EU–US Data Privacy Framework에 따른 Cloudflare의 인증 또는 유럽연합 집행위원회의 표준 계약 조항을 근거로 합니다.
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. 이용자의 권리</h2>
          <p>
            이용자는 당사가 자신의 개인정보를 보유하고 있는지 문의하고 사본을 요청하며 정정을 요구할 수 있습니다. GDPR이 적용되는 경우 삭제 또는 처리 제한을 요구하고, 정당한 이익에 근거한 처리에 반대하며, 제공한 데이터를 이동 가능한 형식으로 받을 수 있습니다. <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>으로 연락하면 홍콩 조례가 정한 40일 이내에 답변하며, GDPR이 1개월을 요구하는 경우에는 더 빨리 답변합니다. POSI는 방문자를 식별하지 않으므로, 이용자가 이메일로 보낸 내용 외에는 대개 보유한 데이터가 없습니다.
          </p>
          <p>
            홍콩 개인정보 보호위원회(Office of the Privacy Commissioner for Personal Data, Hong Kong)나 거주지 또는 근무지의 개인정보 감독기관에 민원을 제기할 수도 있습니다.
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. 보안</h2>
          <p>
            POSI는 HTTPS로만 제공되는 정적 사이트이며, 페이지가 연결할 수 있는 외부 서비스를 제한하는 콘텐츠 보안 정책을 적용합니다. 침해될 수 있는 이용자 데이터베이스가 없습니다.
          </p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. 아동</h2>
          <p>
            POSI는 성인을 위한 연구 도구이며 아동을 대상으로 하지 않습니다. 당사는 아동의 개인정보를 고의로 수집하지 않습니다.
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. 방침의 변경</h2>
          <p>
            변경 사항은 이 페이지에 게시하고 상단의 날짜를 갱신합니다. 데이터 이용 방식에 영향을 주는 변경은 <Link href={L('/announcements/')}>소식</Link>에도 공지합니다.
          </p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. 문의</h2>
          <p>
            Panorama Scholarly Group Ltd., Hong Kong SAR &middot;{' '}
            <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
          </p>
        </section>
      </div>
    </div>
  )
}
