import { JournalRecordView, journalRecordMetadata, journalRecordParams } from '@/components/views/JournalRecordView'
import { langParams, localeOf, type LangProps } from '@/i18n/routes'

type Props = LangProps<{ code: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return langParams(journalRecordParams, p => `/journal/${p.code}/`)
}

export async function generateMetadata(props: Props) {
  return journalRecordMetadata((await props.params).code, await localeOf(props))
}

export default async function Page(props: Props) {
  return <JournalRecordView code={(await props.params).code} locale={await localeOf(props)} />
}
