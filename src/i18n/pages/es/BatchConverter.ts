import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: 'Encontrada por búsqueda de título: compruebe que es la obra correcta',
    input: 'Elaborada a partir del texto introducido, sin verificar con Crossref',
  },
  failed: 'No se pudo realizar la conversión. Compruebe la conexión e inténtelo de nuevo.',
  converting: 'Convirtiendo {done} / {total}…', converted: '{n} convertidas', notFound: ' · {n} no encontradas',
  outputFormat: 'Formato de salida', sort: 'Ordenar de la A a la Z', copyAll: 'Copiar todo', copied: 'Copiado', download: 'Descargar',
  shortNote: 'Nota abreviada', inText: 'En el texto', byHand: 'No encontradas: deben convertirse manualmente',
}
