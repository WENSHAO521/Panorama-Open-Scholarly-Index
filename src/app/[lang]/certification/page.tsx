import { CertificationView, certificationMetadata } from '@/components/views/CertificationView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/certification/', certificationMetadata, CertificationView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
