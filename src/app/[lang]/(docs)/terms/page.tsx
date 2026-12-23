import { TermsView, termsMetadata } from '@/components/views/docs/TermsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/terms/', termsMetadata, TermsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
