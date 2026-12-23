import { EditorialPolicyView, editorialPolicyMetadata } from '@/components/views/docs/EditorialPolicyView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/editorial-policy/', editorialPolicyMetadata, EditorialPolicyView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
