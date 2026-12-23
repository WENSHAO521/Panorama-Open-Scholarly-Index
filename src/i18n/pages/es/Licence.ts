import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': 'Licencia abierta propia de la editorial',
    'other-oa': 'Otra licencia abierta',
    'implied-oa': 'Acceso abierto, sin licencia declarada',
    'public-domain': 'Dominio público',
    'public domain': 'Dominio público',
    'open access': 'Acceso abierto',
    "publisher's own license": 'Licencia propia de la editorial',
  },
  publicDomainMark: 'Marca de dominio público', terms: host => `Condiciones de la licencia (${host})`,
}
