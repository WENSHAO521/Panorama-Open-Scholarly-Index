import { SubjectsView, subjectsMetadata } from '@/components/views/SubjectsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/subjects/', subjectsMetadata, SubjectsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
