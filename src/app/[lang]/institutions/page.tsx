import { Suspense } from 'react'
import { InstitutionsView } from '@/components/views/InstitutionsView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage, type TranslatedLocale } from '@/i18n/routes'

const META: Record<TranslatedLocale, { title: string; description: string }> = {
  'zh-Hans': {
    title: '机构 · POSI',
    description: '在研究机构注册库（ROR）中检索研究机构，附持久 ROR ID。',
  },
}

const page = translatedPage('/institutions/', l => ({ ...META[l], alternates: pageAlternates('/institutions/', l) }), () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <InstitutionsView />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
