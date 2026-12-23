import { ZoneCertificateView, zoneCertificateMetadata } from '@/components/views/CertificateView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/certificate/zone/', zoneCertificateMetadata, ZoneCertificateView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
