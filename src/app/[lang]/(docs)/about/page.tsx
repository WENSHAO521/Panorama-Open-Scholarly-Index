import { AboutView, aboutMetadata } from '@/components/views/docs/AboutView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/about/', aboutMetadata, AboutView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
