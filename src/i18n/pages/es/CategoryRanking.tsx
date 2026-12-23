import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: 'Clasificación por citas: todas las categorías', rankings: 'Clasificaciones', allCrumb: 'Todas las categorías', csv: 'CSV de revistas clasificadas',
  allLead: n => <>Las {n} revistas con posición en su categoría, ordenadas por PNCI. Las posiciones, los percentiles, los cuartiles y las Zones corresponden al lugar de cada revista dentro de su propia categoría PSC.</>,
  lead: (n, code, name, domain, core) => <>{n} revistas de <span className="font-mono">{code}</span> {name} ({domain}), clasificadas según el PNCI. {core > 0 ? `De ellas, ${core} pertenecen a la Colección Principal.` : ''}</>,
  none: (code, name, domain, when, why) => <><span className="font-mono">{code}</span> {name} ({domain}) no tiene Clasificación por citas{when}{why}.</>,
  yet: ' por el momento', inYear: y => ` en ${y}`, tooFew: q => `: menos de ${q} revistas cumplen los requisitos mínimos de datos`,
  snapshot: d => ` Instantánea de ${d}.`, how: 'Cómo funciona la clasificación', end: '.',
  capped: (cap, total, ranked, complete, index) => <>Se muestran las {cap} primeras revistas de un total de {total}. El {ranked} contiene todas las revistas clasificadas; el {complete}, todas las revistas de la edición, y el {index} ofrece un archivo por categoría.</>,
  rankedCsv: 'CSV de revistas clasificadas', completeCsv: 'CSV completo', editionIndex: 'índice de la edición',
  provisionalZones: (n, z) => `Esta categoría tiene ${n} revistas clasificadas: las POSI Zones son provisionales por debajo de ${z}.`,
  noZones: (n, z) => `Esta categoría tiene ${n} revistas clasificadas: no se asignan POSI Zones por debajo de ${z}.`,
  footer: (v, p, m) => `${v}. Las posiciones provisionales (línea discontinua) corresponden a ${p}–${m} documentos admisibles o a documentos de un solo año de publicación, y no llevan Zone.`,
  unranked: (n, current) => ` Otras ${n} revistas de esta categoría tienen datos de citas pero no posición (documentos insuficientes, cobertura de citas incompleta o categoría demasiado pequeña)${current ? '; su PNCI se muestra en la página de cada revista' : ''}.`,
}
