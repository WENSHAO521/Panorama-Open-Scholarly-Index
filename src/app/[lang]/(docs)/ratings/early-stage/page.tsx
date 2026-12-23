import { AjrEarlyStageView, ajrEarlyStageMetadata } from '@/components/views/docs/AjrEarlyStageView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/ratings/early-stage/', ajrEarlyStageMetadata, AjrEarlyStageView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
