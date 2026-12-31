import { TransparencyView, transparencyMetadata } from '@/components/views/docs/TransparencyView'

export const metadata = transparencyMetadata('en')

export default function Page() {
  return <TransparencyView locale="en" />
}
