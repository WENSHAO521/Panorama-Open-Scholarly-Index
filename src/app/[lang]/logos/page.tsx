import { LogosView, logosMetadata } from '@/components/views/LogosView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/logos/', logosMetadata, LogosView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
