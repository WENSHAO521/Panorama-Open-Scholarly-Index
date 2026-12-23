import { SchemaView, schemaMetadata } from '@/components/views/docs/SchemaView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/docs/schema/', schemaMetadata, SchemaView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
