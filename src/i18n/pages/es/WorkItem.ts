import { PUBLICATION_TYPE_ES } from '@/i18n/openalex-es'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: ' y {n} más', sep: ', ',
  openAccess: 'Acceso abierto', retracted: 'Retractada', untitled: 'Sin título', noSource: 'Fuente no registrada',
  vol: 'Vol. {v}', no: 'N.º {n}', pp: 'pp. {p}', fullText: 'Texto completo', cite: 'Citar',
  citationsTitle: 'Citas registradas en OpenAlex', citations: ' citas', journal: 'Revista',
  registry: 'De {source}', registryTitle: 'Registro de {source}, consultado junto con OpenAlex; no figura entre los resultados de OpenAlex',
  registryCitations: 'Citas registradas en {source}',
  types: PUBLICATION_TYPE_ES,
}
