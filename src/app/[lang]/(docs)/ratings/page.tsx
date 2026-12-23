import { RatingsView, ratingsMetadata } from '@/components/views/docs/RatingsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/ratings/', ratingsMetadata, RatingsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
