// One reading of the journal country field, for the map, the country
// list, journal pages and the directory.
//
// The country field holds one of three spellings:
//   - ISO 3166-1 alpha-2 codes ("GB", "ID"), in the global corpus (from
//     OpenAlex) and in the data layer's journal records;
//   - English names ("United Kingdom"), in the curated records;
//   - MARC country codes (Library of Congress), in older library records:
//     two letters for most countries and three for US states, UK nations,
//     Canadian provinces and Australian states ("cau" California).
// A two-letter code that is a current ISO code is read as ISO. The corpus once
// held MARC codes too, and codes such as CI, SZ, MV and NE were read as MARC;
// it is ISO throughout now, and that reading put the journals of Cote d'Ivoire
// in Croatia, of Eswatini in Switzerland and of the Maldives in Moldova.

import { LISTED_PLACES } from './country-list.ts'

/** Common abbreviations, checked first. */
const ALIASES: Record<string, string> = { UK: 'GB', USA: 'US', UAE: 'AE' }

/** MARC two-letter codes that are not ISO codes, or not current ones. */
const MARC_ONLY: Record<string, string> = {
  AA: 'AL', AJ: 'AZ', BU: 'BG', CB: 'KH', CE: 'LK', EM: 'TL', HO: 'HN', II: 'IN', JA: 'JP', KO: 'KR', KU: 'KW',
  LE: 'LB', NN: 'VU', PO: 'PT', RB: 'RS', RM: 'RO', SP: 'ES', SQ: 'SZ', SU: 'RU', SW: 'SE', TS: 'AE',
  TU: 'TR', UN: 'UA', VM: 'VN', XE: 'EE', XN: 'MK', XO: 'SK', XR: 'CZ', XV: 'SI',
}

/** MARC three-letter codes by their last letter: US states, UK nations, Canadian provinces, Australian states. */
const MARC_SUBDIVISION: Record<string, string> = { U: 'US', K: 'GB', C: 'CA', A: 'AU' }

/** Retired ISO codes that share a current country's English name ("UK", "FX", "SU" ...). */
const RETIRED = new Set(['AN', 'BU', 'CS', 'DD', 'DY', 'FX', 'HV', 'NH', 'RH', 'SU', 'TP', 'UK', 'VD', 'YD', 'YU', 'ZR'])

/** Names used by Natural Earth (the world map) and older records that Intl does not give. */
const EXTRA_NAMES: Record<string, string> = {
  'W. Sahara': 'EH', 'United States of America': 'US', 'Dem. Rep. Congo': 'CD', 'Dominican Rep.': 'DO',
  'Falkland Is.': 'FK', 'Fr. S. Antarctic Lands': 'TF', "Côte d'Ivoire": 'CI', 'Central African Rep.': 'CF',
  Congo: 'CG', 'Eq. Guinea': 'GQ', eSwatini: 'SZ', Palestine: 'PS', Myanmar: 'MM', Turkey: 'TR',
  'Solomon Is.': 'SB', 'N. Cyprus': 'CY', Somaliland: 'SO', 'Bosnia and Herz.': 'BA', Macedonia: 'MK',
  'Trinidad and Tobago': 'TT', 'S. Sudan': 'SS', 'Czech Republic': 'CZ', 'China, Hong Kong SAR': 'HK',
  // Natural Earth 1:50m short names (the map's small places)
  Vatican: 'VA', 'Marshall Is.': 'MH', 'N. Mariana Is.': 'MP', 'U.S. Virgin Is.': 'VI', 'British Virgin Is.': 'VG',
  'Saint Helena': 'SH', 'Pitcairn Is.': 'PN', 'Cayman Is.': 'KY', 'Turks and Caicos Is.': 'TC',
  'São Tomé and Principe': 'ST', 'St. Vin. and Gren.': 'VC', 'Saint Lucia': 'LC', 'St. Kitts and Nevis': 'KN',
  'Cook Is.': 'CK', 'St. Pierre and Miquelon': 'PM', 'Wallis and Futuna Is.': 'WF', 'St-Martin': 'MF',
  'St-Barthélemy': 'BL', 'Fr. Polynesia': 'PF', Åland: 'AX', 'Faeroe Is.': 'FO', Macao: 'MO', 'Hong Kong': 'HK',
  'Cabo Verde': 'CV', 'Antigua and Barb.': 'AG', 'S. Geo. and the Is.': 'GS', 'Br. Indian Ocean Ter.': 'IO',
  'Heard I. and McDonald Is.': 'HM',
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
let byName: Map<string, string> | null = null

function codeForName(name: string): string | null {
  if (!byName) {
    byName = new Map()
    const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    for (const a of L) for (const b of L) {
      const code = a + b
      if (RETIRED.has(code)) continue
      try { const n = regionNames.of(code); if (n && n !== code && !byName.has(n)) byName.set(n, code) } catch { /* not a region */ }
    }
    for (const [n, code] of Object.entries(EXTRA_NAMES)) byName.set(n, code)
    // The site's own names ("DR Congo", "Ivory Coast"), so a displayed name reads back.
    for (const p of LISTED_PLACES.values()) byName.set(p.name, p.code)
  }
  return byName.get(name) ?? null
}

/** The ISO 3166-1 alpha-2 code for a country field (ISO code, MARC code or English name), or null. */
export function isoCountry(raw: string | null | undefined): string | null {
  if (!raw) return null
  const v = raw.trim()
  const alias = ALIASES[v.toUpperCase()]
  if (alias) return alias
  if (/^[A-Za-z]{2}$/.test(v)) {
    const c = v.toUpperCase()
    return MARC_ONLY[c] ?? c
  }
  if (/^[A-Za-z]{3}$/.test(v)) return MARC_SUBDIVISION[v.slice(2).toUpperCase()] ?? null
  return codeForName(v)
}

/**
 * The English name for a country field: the editors' list name (country-list.ts)
 * when listed, else the Intl name, else the field itself.
 */
export function countryDisplayName(raw: string | null | undefined): string | null {
  if (!raw) return null
  const code = isoCountry(raw)
  if (code) {
    const listed = LISTED_PLACES.get(code)
    if (listed) return listed.name
    try { const n = regionNames.of(code); if (n && n !== code) return n } catch { /* not a region */ }
  }
  return raw.trim()
}
