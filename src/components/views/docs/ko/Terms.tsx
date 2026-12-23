import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '이용 약관',
  description: 'posi.panorama-sg.com에서 제공하는 Panorama Open Scholarly Index의 이용 약관.',
}

const L = (p: string) => localizedHref('ko', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ko" title="이용 약관" crumbs={[{ label: 'POSI', href: L('/') }, { label: '법적 고지' }, { label: '이용 약관' }]}>
        <p className="max-w-[68ch]">
          이 약관은 홍콩특별행정구의 Panorama Scholarly Group Ltd.(&ldquo;당사&rdquo;)가 발행하는 posi.panorama-sg.com(&ldquo;POSI&rdquo;)의 이용에 적용됩니다. POSI를 이용하면 이 약관에 동의하는 것으로 봅니다.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          이 번역문은 참고용입니다. 한국어 번역문과 <Link href="/terms/">영어 원문</Link>이 다를 경우 영어 원문이 우선합니다.
        </p>

        <section aria-labelledby="service">
          <h2 id="service">1. 서비스</h2>
          <p>
            POSI는 인용 색인 및 학술지 디렉터리입니다. Crossref와 OpenAlex의 메타데이터에, 공개된 <Link href={L('/methodology/')}>평가 방법론</Link>과 <Link href={L('/editorial-policy/')}>편집 정책</Link>에 따라 생성한 POSI 자체의 분류, 평가 및 순위를 결합하여 제공합니다.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">2. 데이터 및 소프트웨어 라이선스</h2>
          <p>
            POSI 데이터는 CC BY 4.0으로 이용이 허락되며, POSI를 출처로 표시하면 재사용하고 재배포할 수 있습니다. 제3자 메타데이터에는 원래의 라이선스가 적용됩니다. POSI 소프트웨어는 MIT 라이선스로 이용이 허락됩니다. POSI의 이름과 로고를 보증을 암시하는 방식으로 사용하는 것은 허락되지 않습니다.
          </p>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">3. 순위 및 증명서의 이용</h2>
          <p>
            <Link href={L('/responsible-use/')}>책임 있는 이용</Link> 지침은 이 약관의 일부입니다. 색인 증명서는 발급일에 POSI에 색인된 학술지에 문헌이 게재되었음을 증명하며, 누구나 <Link href={L('/certificate/verify/')}>증명서 검증</Link>에서 확인할 수 있습니다. 증명서를 변경하거나, 핵심 컬렉션 인증이 아닌데도 색인 등재를 핵심 컬렉션 인증으로 제시하는 것은 허용되지 않습니다.
          </p>
        </section>

        <section aria-labelledby="warranty">
          <h2 id="warranty">4. 보증의 부인</h2>
          <p>
            POSI는 &ldquo;있는 그대로&rdquo; 제공됩니다. 당사는 레코드를 정확하게 유지하고 오류를 신속히 정정하기 위해 노력하지만, 레코드, 점수 또는 순위가 완전하거나 최신이거나 오류가 없음을 보증하지 않습니다. 등록기관 데이터는 등록기관이 제공한 그대로 표시합니다.
          </p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">5. 책임의 제한</h2>
          <p>
            법률이 허용하는 최대 범위에서, Panorama Scholarly Group Ltd.는 POSI의 데이터, 순위 또는 증명서를 신뢰하여 발생한 손실에 대해 책임을 지지 않습니다.
          </p>
        </section>

        <section aria-labelledby="links">
          <h2 id="links">6. 외부 사이트</h2>
          <p>
            POSI는 학술지 웹사이트, DOI 확인 서비스 및 기타 서비스로 연결됩니다. 당사는 해당 사이트의 내용이나 이용 가능 여부에 대해 책임을 지지 않습니다.
          </p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">7. 준거법 및 변경</h2>
          <p>
            이 약관에는 홍콩특별행정구의 법률이 적용됩니다. 변경 사항은 이 페이지에 게시합니다. 문의: <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
