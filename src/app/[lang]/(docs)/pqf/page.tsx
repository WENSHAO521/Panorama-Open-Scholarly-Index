import { PqfView, pqfMetadata } from '@/components/views/docs/PqfView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/pqf/', pqfMetadata, PqfView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
