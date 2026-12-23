import { Suspense } from 'react'
import { WorkViewer } from '@/components/views/WorkViewer'
import { translatedPage, type TranslatedLocale } from '@/i18n/routes'

const META: Record<TranslatedLocale, { title: string; description: string }> = {
  'zh-Hans': {
    title: '文献',
    description: '文献详情：作者、摘要、期刊、引用次数与现成的引文格式。',
  },
}

const page = translatedPage('/work/', l => META[l], () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <WorkViewer />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
