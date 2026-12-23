import { AnnouncementsView, announcementsMetadata } from '@/components/views/docs/AnnouncementsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/announcements/', announcementsMetadata, AnnouncementsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
