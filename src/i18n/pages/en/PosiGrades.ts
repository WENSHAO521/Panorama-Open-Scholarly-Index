import type { PosiZone } from '@/lib/evaluation/rules'
import { QUARTILE_TOOLTIP } from '@/lib/evaluation/rules'
import { ZONE_SHARE } from '@/lib/evaluation/display'

export const text = {
  core: 'Core Collection', coreTitle: 'Core Collection: certified after PQF editorial evaluation',
  indexed: 'Indexed', indexedTitle: 'Indexed from registry metadata; not certified',
  ajrTitle: 'AJR Rating: an absolute lifecycle rating, A+ to D',
  provisional: 'provisional', provisionalTitle: 'Provisional. ',
  cqUnranked: 'C-Q unranked', cqUnrankedTitle: 'Citation Quartile: not yet ranked',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}: {share} of its PSC category by PNCI percentile', zoneProvisional: ' (provisional)',
  zoneUnassigned: 'Zone unassigned', zoneUnassignedTitle: 'POSI Zone: not yet assigned',
  label: 'POSI grades: {list}. How to read POSI grades', own: 'POSI’s own grades', sep: ', ',
  quartileTitle: QUARTILE_TOOLTIP, share: ZONE_SHARE as Record<PosiZone, string>,
}
