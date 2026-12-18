import { Suspense } from 'react'
import { InstitutionsView } from '@/components/views/InstitutionsView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: '机构 · POSI',
  description: '在研究机构注册库（ROR）中检索研究机构，附持久 ROR ID。',
  alternates: pageAlternates('/institutions/', 'zh-Hans'),
}

export default function Page() {
  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <InstitutionsView />
      </Suspense>
    </div>
  )
}
