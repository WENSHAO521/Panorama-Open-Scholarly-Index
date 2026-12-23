import { Suspense } from 'react'
import { JournalCompareView } from '@/components/views/JournalCompareView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/journals/compare/', l => ({ ...VIEWER_META[l].compare, alternates: pageAlternates('/journals/compare/', l) }), () => (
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
