import { Suspense } from 'react'
import { WorkViewer } from '@/components/views/WorkViewer'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/work/', l => VIEWER_META[l].work, () => (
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
