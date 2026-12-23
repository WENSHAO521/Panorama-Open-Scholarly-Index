import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: 'Ediciones de la clasificación', edition: 'Edición', current: ' · vigente',
  title: 'Clasificación de revistas por citas', titleYear: 'Clasificación de revistas por citas {year}', rankings: 'Clasificaciones', download: 'Descargar {year}',
  leadA: 'Las revistas se clasifican según el ',
  leadB: ', el POSI Normalized Citation Indicator, dentro de su categoría temática PSC. Los cuartiles de citas y las POSI Zones se basan en los percentiles de PNCI dentro de las categorías PSC admisibles. Las categorías nunca se combinan. ',
  leadAvailable: '{n} revistas clasificadas en {cats} categorías; instantánea de {date}. ',
  methodologyPre: 'Más información: ', methodology: 'metodología', end: '.',
  stats: [
    ['Indicador de clasificación', 'PNCI', 'Citas por documento en relación con los documentos del mismo campo PSC, año de publicación y tipo ({pnci}). La media del campo es 1.00.'],
    ['Cuartil de citas', 'C-Q1 a C-Q4', 'A partir del percentil de rango medio: C-Q1 desde 75. Los empates comparten posición y percentil.'],
    ['POSI Zone', 'Zone 1 a 4', '5 % superior, 5–20 % superior, 20–50 % superior y 50 % inferior, según el mismo percentil. Las Zones oficiales requieren al menos {zone} revistas en la categoría.'],
    ['Datos mínimos', '{items} documentos o más', 'Oficial: al menos {items} documentos admisibles de {years} o más años de publicación y una cobertura de citas del {coverage} %; con {prov}–{max} documentos es provisional. Las categorías con menos de {catq} revistas no se clasifican.'],
  ],
  cats: 'Categorías temáticas', catsPending: 'Cada categoría tendrá su propia clasificación cuando se publique la primera edición.',
  notRanked: 'Sin clasificar', core: '{n} de la Colección Principal', sep: ', ',
  all: 'Todas las categorías', highest: 'Revistas con el PNCI más alto, {n} primeras',
  highestNote: 'Ordenadas por PNCI entre categorías para facilitar la consulta. Todas las posiciones, percentiles, cuartiles y Zones corresponden al lugar de la revista dentro de su propia categoría PSC.',
  archived: 'Edición de {year}, tal como se publicó{snapshot}{archive}. Las ediciones no se modifican una vez publicadas; cada año se calcula con la versión de la metodología que indica ({version}, {pnciVersion}), por lo que las posiciones de cada edición solo permiten comparar revistas dentro de ese año. La pertenencia a la Colección Principal y las calificaciones AJR describen el estado actual de la revista y solo se muestran en la edición vigente.',
  snapshot: ' (instantánea de {date})', archive: ', archivo {archive}',
}
