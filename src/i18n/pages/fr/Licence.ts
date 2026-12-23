import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': 'Licence ouverte propre à l’éditeur',
    'other-oa': 'Autre licence ouverte',
    'implied-oa': 'Libre accès, sans licence déclarée',
    'public-domain': 'Domaine public',
    'public domain': 'Domaine public',
    'open access': 'Libre accès',
    "publisher's own license": 'Licence propre à l’éditeur',
  },
  publicDomainMark: 'Marque du domaine public', terms: host => `Conditions de la licence (${host})`,
}
