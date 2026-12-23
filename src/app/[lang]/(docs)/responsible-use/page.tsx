import { ResponsibleUseView, responsibleUseMetadata } from '@/components/views/docs/ResponsibleUseView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/responsible-use/', responsibleUseMetadata, ResponsibleUseView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
