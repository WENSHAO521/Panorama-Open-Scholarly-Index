import { WorkspaceView } from '@/components/views/WorkspaceView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage } from '@/i18n/routes'
import { VIEWER_META } from '@/i18n/viewer-meta'

const page = translatedPage('/workspace/', l => ({ ...VIEWER_META[l].workspace, alternates: pageAlternates('/workspace/', l) }), () => (
  <div className="wrap">
    <WorkspaceView />
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
