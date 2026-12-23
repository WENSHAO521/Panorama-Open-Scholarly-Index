import type { text as en } from '../en/JournalsView'

export const text: typeof en = {
  title: 'Revues',
  description: 'Toutes les revues indexées dans Panorama Open Scholarly Index, organisées par catégorie thématique, avec indication du libre accès, de l’inclusion dans le DOAJ et de l’appartenance à la Collection principale.',
  lead: '{n} revues indexées, organisées par catégorie thématique. Recherchez par titre, éditeur ou ISSN, ou ouvrez une catégorie pour parcourir, filtrer et télécharger ses revues.',
  stats: { indexed: 'Revues indexées', core: 'Collection principale', oa: 'Libre accès', subjects: 'Catégories thématiques' },
  bySubject: 'Parcourir par matière',
  unclassifiedTitle: '{n} revues ne sont pas encore classées par matière.',
  unclassifiedBody: 'Elles sont indexées et consultables comme toutes les autres, mais n’ont pas encore de profil thématique, généralement parce qu’elles sont enregistrées auprès de Crossref et qu’OpenAlex ne les décrit pas encore. Recherchez-les ci-dessus ou parcourez-les par ordre alphabétique.',
  az: 'Parcourir de A à Z',
}
