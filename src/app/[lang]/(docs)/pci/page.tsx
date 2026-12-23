import { PciView, pciMetadata } from '@/components/views/docs/PciView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/pci/', pciMetadata, PciView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
