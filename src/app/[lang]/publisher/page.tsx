import { Suspense } from 'react'
import { PublisherViewer } from '@/components/views/PublisherViewer'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/publisher/', l => ({ ...VIEWER_META[l].publisher, robots: { index: false } }), () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <PublisherViewer />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
