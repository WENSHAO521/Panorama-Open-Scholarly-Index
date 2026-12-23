import { notFound } from 'next/navigation'
import { getEdition } from '@/lib/ranking-editions'
import { RankingsOverview } from '@/components/RankingViews'
import { editionMetadata, editionParams } from '@/components/views/ranking-pages'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ year: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(editionParams, p => `/rankings/edition/${p.year}/`)
}

export async function generateMetadata(props: Props) {
  return editionMetadata((await props.params).year, await localeOf(props))
}

export default async function Page(props: Props) {
  const e = getEdition(Number((await props.params).year))
  if (!e) notFound()
  return <RankingsOverview e={e} byYear locale={await localeOf(props)} />
}
