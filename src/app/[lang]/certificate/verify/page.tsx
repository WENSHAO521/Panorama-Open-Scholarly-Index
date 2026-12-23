import { VerifyCertificateView, verifyCertificateMetadata } from '@/components/views/CertificateView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/certificate/verify/', verifyCertificateMetadata, VerifyCertificateView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
