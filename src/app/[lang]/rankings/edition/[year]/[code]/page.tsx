import { notFound } from 'next/navigation'
import { editionCategories, getEdition } from '@/lib/ranking-editions'
import { CategoryRankingView } from '@/components/RankingViews'
import { editionCategoryMetadata, editionCategoryParams } from '@/components/views/ranking-pages'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ year: string; code: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(editionCategoryParams, p => `/rankings/edition/${p.year}/${p.code}/`)
}

export async function generateMetadata(props: Props) {
  const { year, code } = await props.params
  return editionCategoryMetadata(year, code, await localeOf(props))
}

export default async function Page(props: Props) {
  const { year, code } = await props.params
  const e = getEdition(Number(year))
  if (!e || (code !== 'all' && !editionCategories(e).some(x => x.code === code))) notFound()
  return <CategoryRankingView e={e} code={code} byYear locale={await localeOf(props)} />
}
