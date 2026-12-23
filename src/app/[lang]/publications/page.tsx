import { PublicationsView, publicationsMetadata } from '@/components/views/PublicationsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/publications/', publicationsMetadata, PublicationsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
