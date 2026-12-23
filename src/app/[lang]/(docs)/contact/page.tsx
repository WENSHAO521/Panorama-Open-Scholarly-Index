import { ContactView, contactMetadata } from '@/components/views/docs/ContactView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/contact/', contactMetadata, ContactView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
