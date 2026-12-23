import { Suspense } from 'react'
import { JournalCompareView } from '@/components/views/JournalCompareView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/journals/compare/', () => ({ title: 'Compare journals · POSI' }), () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <JournalCompareView />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
