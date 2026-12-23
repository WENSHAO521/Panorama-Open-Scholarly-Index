import { Suspense } from 'react'
import { InstitutionsView } from '@/components/views/InstitutionsView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/institutions/', l => ({ ...VIEWER_META[l].institutions, alternates: pageAlternates('/institutions/', l) }), () => (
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
