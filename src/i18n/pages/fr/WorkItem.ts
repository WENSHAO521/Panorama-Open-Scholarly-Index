import { PUBLICATION_TYPE_FR } from '@/i18n/openalex-fr'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: ' et {n} autres', sep: ', ',
  openAccess: 'Libre accès', retracted: 'Rétractée', untitled: 'Sans titre', noSource: 'Source non renseignée',
  vol: 'Vol. {v}', no: 'N° {n}', pp: 'p. {p}', fullText: 'Texte intégral', cite: 'Citer',
  citationsTitle: 'Citations recensées dans OpenAlex', citations: ' citations', journal: 'Revue',
  registry: 'De {source}', registryTitle: 'Notice de {source}, interrogé en même temps qu’OpenAlex ; absente des résultats d’OpenAlex',
  registryCitations: 'Citations recensées dans {source}',
  types: PUBLICATION_TYPE_FR,
}
