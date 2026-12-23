import { PublishersView, publishersMetadata } from '@/components/views/PublishersView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/publishers/', publishersMetadata, PublishersView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
