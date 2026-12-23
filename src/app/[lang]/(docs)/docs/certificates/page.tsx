import { CertificatesDocView, certificatesDocMetadata } from '@/components/views/docs/CertificatesDocView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/docs/certificates/', certificatesDocMetadata, CertificatesDocView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
