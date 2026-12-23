import { AnnouncementView, announcementMetadata, announcementParams } from '@/components/views/docs/AnnouncementView'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return announcementParams('en')
}

export async function generateMetadata(props: Props) {
  return announcementMetadata((await props.params).slug, 'en')
}

export default async function Page(props: Props) {
  return <AnnouncementView slug={(await props.params).slug} locale="en" />
}
