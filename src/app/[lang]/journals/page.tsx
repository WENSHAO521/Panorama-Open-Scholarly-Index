import { JournalsView, journalsMetadata } from '@/components/views/JournalsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/journals/', journalsMetadata, JournalsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
