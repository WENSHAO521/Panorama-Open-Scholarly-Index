import { SubjectJournalsView, subjectJournalsMetadata, subjectJournalsParams } from '@/components/views/SubjectJournalsView'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ code: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(subjectJournalsParams, p => `/journals/subject/${p.code}/`)
}

export async function generateMetadata(props: Props) {
  return subjectJournalsMetadata((await props.params).code, await localeOf(props))
}

export default async function Page(props: Props) {
  return <SubjectJournalsView code={(await props.params).code} locale={await localeOf(props)} />
}
