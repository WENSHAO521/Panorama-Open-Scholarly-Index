import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: 'Classement par citations : toutes les catégories', rankings: 'Classements', allCrumb: 'Toutes les catégories', csv: 'CSV des revues classées',
  allLead: n => <>Les {n} revues disposant d’un rang dans leur catégorie, triées par PNCI. Les rangs, percentiles, quartiles et Zones correspondent à la place de chaque revue au sein de sa propre catégorie PSC.</>,
  lead: (n, code, name, domain, core) => <>{n} revues de la catégorie <span className="font-mono">{code}</span> {name} ({domain}), classées selon le PNCI. {core > 0 ? `Parmi elles, ${core} appartiennent à la Collection principale.` : ''}</>,
  none: (code, name, domain, when, why) => <><span className="font-mono">{code}</span> {name} ({domain}) n’a pas de Classement par citations{when}{why}.</>,
  yet: ' pour le moment', inYear: y => ` en ${y}`, tooFew: q => ` : moins de ${q} revues satisfont aux exigences minimales de données`,
  snapshot: d => ` Instantané : ${d}.`, how: 'Fonctionnement du classement', end: '.',
  capped: (cap, total, ranked, complete, index) => <>Les {cap} premières revues sur {total} sont affichées. Le {ranked} contient toutes les revues classées ; le {complete}, toutes les revues de l’édition ; l’{index} propose un fichier par catégorie.</>,
  rankedCsv: 'CSV des revues classées', completeCsv: 'CSV complet', editionIndex: 'index de l’édition',
  provisionalZones: (n, z) => `Cette catégorie compte ${n} revues classées : les POSI Zones sont provisoires en dessous de ${z}.`,
  noZones: (n, z) => `Cette catégorie compte ${n} revues classées : aucune POSI Zone n’est attribuée en dessous de ${z}.`,
  footer: (v, p, m) => `${v}. Les rangs provisoires (ligne pointillée) correspondent à ${p}–${m} documents admissibles ou à des documents d’une seule année de publication, et ne comportent pas de Zone.`,
  unranked: (n, current) => ` ${n} autres revues de cette catégorie disposent de données de citations mais pas de rang (documents insuffisants, couverture des citations incomplète ou catégorie trop petite)${current ? ' ; leur PNCI figure sur la page de chaque revue' : ''}.`,
}
