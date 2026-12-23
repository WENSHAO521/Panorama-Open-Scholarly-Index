import { AnnouncementView, announcementMetadata, announcementParams } from '@/components/views/docs/AnnouncementView'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(announcementParams, p => `/announcements/${p.slug}/`)
}

export async function generateMetadata(props: Props) {
  return announcementMetadata((await props.params).slug, await localeOf(props))
}

export default async function Page(props: Props) {
  return <AnnouncementView slug={(await props.params).slug} locale={await localeOf(props)} />
}
