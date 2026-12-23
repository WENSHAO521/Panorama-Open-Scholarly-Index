import { PrivacyView, privacyMetadata } from '@/components/views/docs/PrivacyView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/privacy/', privacyMetadata, PrivacyView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
