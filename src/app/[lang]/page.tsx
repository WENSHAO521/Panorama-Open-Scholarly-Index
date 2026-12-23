import { HomePage, homeMetadata } from '@/components/HomePage'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/', homeMetadata, HomePage)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
