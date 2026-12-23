import { DataAccessView, dataAccessMetadata } from '@/components/views/docs/DataAccessView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/docs/data/', dataAccessMetadata, DataAccessView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
