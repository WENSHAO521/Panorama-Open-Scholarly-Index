import { GradesView, gradesMetadata } from '@/components/views/docs/GradesView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/grades/', gradesMetadata, GradesView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
