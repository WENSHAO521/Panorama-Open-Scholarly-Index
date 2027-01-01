import { BenchmarkView, benchmarkMetadata } from '@/components/views/docs/BenchmarkView'

export const metadata = benchmarkMetadata('en')

export default function Page() {
  return <BenchmarkView locale="en" />
}
