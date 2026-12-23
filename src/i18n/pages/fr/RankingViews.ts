import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: 'Éditions du classement', edition: 'Édition', current: ' · en vigueur',
  title: 'Classement des revues par citations', titleYear: 'Classement des revues par citations {year}', rankings: 'Classements', download: 'Télécharger {year}',
  leadA: 'Les revues sont classées selon le ',
  leadB: ', le POSI Normalized Citation Indicator, au sein de leur catégorie thématique PSC. Les quartiles de citations et les POSI Zones reposent sur les percentiles de PNCI au sein des catégories PSC admissibles. Les catégories ne sont jamais regroupées. ',
  leadAvailable: '{n} revues classées dans {cats} catégories ; instantané : {date}. ',
  methodologyPre: 'Pour en savoir plus : ', methodology: 'méthodologie', end: '.',
  stats: [
    ['Indicateur de classement', 'PNCI', 'Citations par document rapportées à celles des documents de même domaine PSC, année de publication et type ({pnci}). La moyenne du domaine est 1.00.'],
    ['Quartile de citations', 'C-Q1 à C-Q4', 'D’après le percentile de rang médian : C-Q1 à partir de 75. Les ex æquo partagent rang et percentile.'],
    ['POSI Zone', 'Zone 1 à 4', 'Premiers 5 %, 5–20 %, 20–50 % supérieurs et 50 % inférieurs, selon le même percentile. Les Zones officielles exigent au moins {zone} revues dans la catégorie.'],
    ['Données minimales', '{items} documents ou plus', 'Officiel : au moins {items} documents admissibles sur {years} années de publication ou plus et une couverture des citations de {coverage} % ; avec {prov}–{max} documents, le classement est provisoire. Les catégories de moins de {catq} revues ne sont pas classées.'],
  ],
  cats: 'Catégories thématiques', catsPending: 'Chaque catégorie aura son propre classement lors de la publication de la première édition.',
  notRanked: 'Non classée', core: '{n} de la Collection principale', sep: ', ',
  all: 'Toutes les catégories', highest: 'Revues au PNCI le plus élevé, {n} premières',
  highestNote: 'Triées par PNCI toutes catégories confondues pour faciliter la consultation. Tous les rangs, percentiles, quartiles et Zones correspondent à la place de la revue au sein de sa propre catégorie PSC.',
  archived: 'Édition {year}, telle que publiée{snapshot}{archive}. Les éditions ne sont pas modifiées après leur publication ; chaque année est calculée selon la version de la méthodologie qu’elle indique ({version}, {pnciVersion}), de sorte que les rangs d’une édition ne permettent de comparer les revues que pour cette année. L’appartenance à la Collection principale et les notes AJR décrivent l’état actuel de la revue et ne sont affichées que dans l’édition en vigueur.',
  snapshot: ' (instantané : {date})', archive: ', archive {archive}',
}
