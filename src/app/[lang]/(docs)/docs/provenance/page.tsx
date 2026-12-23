import { ProvenanceView, provenanceMetadata } from '@/components/views/docs/ProvenanceView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/docs/provenance/', provenanceMetadata, ProvenanceView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
