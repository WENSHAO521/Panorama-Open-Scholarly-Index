import { CoiView, coiMetadata } from '@/components/views/docs/CoiView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/coi/', coiMetadata, CoiView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
