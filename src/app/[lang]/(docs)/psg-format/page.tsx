import { PsgFormatView, psgFormatMetadata } from '@/components/views/docs/PsgFormatView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/psg-format/', psgFormatMetadata, PsgFormatView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
