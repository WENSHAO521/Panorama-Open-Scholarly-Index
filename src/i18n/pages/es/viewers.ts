import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  compare: { title: 'Comparar revistas', description: 'Hasta cuatro revistas en paralelo: datos, indicadores y clasificación por citas tal como los registra POSI.' },
  institutions: { title: 'Instituciones', description: 'Búsqueda de organizaciones de investigación con un ROR ID permanente en el Research Organization Registry (ROR).' },
  publisher: { title: 'Editorial', description: 'Editorial con revistas indexadas en POSI, mostrada en el navegador a partir de los archivos de datos abiertos.' },
  status: { title: 'Estado del servicio', description: 'Comprobación en tiempo real de la capa de datos de POSI y de los servicios académicos a los que llama el navegador, con la instantánea de datos y la versión de evaluación de la compilación actual.' },
  work: { title: 'Publicación', description: 'Detalles de la publicación: autores, resumen, revista, citas recibidas y formatos de cita listos para usar.' },
  workspace: { title: 'Espacio de investigación', description: 'Publicaciones guardadas, etiquetas, notas, búsquedas guardadas e historial, conservados únicamente en el navegador (IndexedDB), con importación y exportación en BibTeX, RIS y CSL-JSON.' },
}
