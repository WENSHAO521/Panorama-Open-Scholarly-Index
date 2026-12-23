import { AjrMatureView, ajrMatureMetadata } from '@/components/views/docs/AjrMatureView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/ratings/mature/', ajrMatureMetadata, AjrMatureView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
