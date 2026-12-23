import { notFound } from 'next/navigation'
import { getCategories, getRankings } from '@/lib/rankings'
import { getEdition } from '@/lib/ranking-editions'
import { CategoryRankingView } from '@/components/RankingViews'
import { categoryMetadata, categoryParams } from '@/components/views/ranking-pages'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ code: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(categoryParams, p => `/rankings/${p.code}/`)
}

export async function generateMetadata(props: Props) {
  return categoryMetadata((await props.params).code, await localeOf(props))
}

export default async function Page(props: Props) {
  const { code } = await props.params
  if (code !== 'all' && !getCategories().some(x => x.code === code)) notFound()
  return <CategoryRankingView e={getEdition(getRankings().year)!} code={code} locale={await localeOf(props)} />
}
