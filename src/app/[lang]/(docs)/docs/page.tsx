import { DocsHomeView, docsHomeMetadata } from '@/components/views/docs/DocsHomeView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/docs/', docsHomeMetadata, DocsHomeView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
