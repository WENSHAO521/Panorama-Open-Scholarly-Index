import { StatusView } from '@/components/views/StatusView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/status/', l => ({ ...VIEWER_META[l].status, alternates: pageAlternates('/status/', l) }), () => (
  <div className="wrap">
    <StatusView />
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
