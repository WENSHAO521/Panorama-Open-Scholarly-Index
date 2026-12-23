import { DatasetsView, datasetsMetadata } from '@/components/views/DatasetsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/datasets/', datasetsMetadata, DatasetsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
