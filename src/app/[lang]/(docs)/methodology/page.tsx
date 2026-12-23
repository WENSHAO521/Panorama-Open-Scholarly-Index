import { MethodologyView, methodologyMetadata } from '@/components/views/docs/MethodologyView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/methodology/', methodologyMetadata, MethodologyView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
