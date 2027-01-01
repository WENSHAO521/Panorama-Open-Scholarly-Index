import { BenchmarkView, benchmarkMetadata } from '@/components/views/docs/BenchmarkView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/benchmark/', benchmarkMetadata, BenchmarkView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
