import { Suspense } from 'react'
import { RecordViewer } from '@/components/views/RecordViewer'
import { recordMetadata } from '@/components/views/journal-metadata'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/record/', recordMetadata, () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <RecordViewer />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
