import { AnnouncementView, announcementMetadata, announcementParams } from '@/components/views/docs/AnnouncementView'

type Props = { params: Promise<{ slug: string }> }

// The News items that carry a Chinese version.
export const dynamicParams = false

export function generateStaticParams() {
  return announcementParams('zh-Hans')
}

export async function generateMetadata(props: Props) {
  return announcementMetadata((await props.params).slug, 'zh-Hans')
}

export default async function Page(props: Props) {
  return <AnnouncementView slug={(await props.params).slug} locale="zh-Hans" />
}
