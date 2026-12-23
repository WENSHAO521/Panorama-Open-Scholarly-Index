import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: '인용 순위: 전체 분야', rankings: '순위', allCrumb: '전체 분야', csv: '순위 학술지 CSV',
  allLead: n => <>분야 내 순위가 있는 학술지 {n}종을 PNCI순으로 나열합니다. 순위, 백분위, 사분위 및 Zone은 모두 각 학술지가 속한 PSC 분야 내에서의 위치입니다.</>,
  lead: (n, code, name, domain, core) => <><span className="font-mono">{code}</span> {name}({domain}) 분야의 학술지 {n}종을 PNCI순으로 매긴 순위입니다. {core > 0 ? `이 중 ${core}종은 핵심 컬렉션 학술지입니다.` : ''}</>,
  none: (code, name, domain, when, why) => <><span className="font-mono">{code}</span> {name}({domain}) 분야에는 {when}인용 순위가 없습니다{why}.</>,
  yet: '아직 ', inYear: y => `${y}년 `, tooFew: q => `(최소 데이터 요건을 충족하는 학술지가 ${q}종 미만)`,
  snapshot: d => ` 스냅샷: ${d}.`, how: '순위 산정 방법', end: '.',
  capped: (cap, total, ranked, complete, index) => <>학술지 {total}종 중 상위 {cap}종을 표시합니다. {ranked}에는 순위가 있는 모든 학술지가, {complete}에는 해당 판의 모든 학술지가 수록되어 있으며, {index}에는 분야별 파일이 정리되어 있습니다.</>,
  rankedCsv: '순위 학술지 CSV', completeCsv: '전체 CSV', editionIndex: '판 색인',
  provisionalZones: (n, z) => `이 분야에는 순위 학술지가 ${n}종 있습니다. ${z}종 미만이면 POSI Zone은 잠정입니다.`,
  noZones: (n, z) => `이 분야에는 순위 학술지가 ${n}종 있습니다. ${z}종 미만이면 POSI Zone을 부여하지 않습니다.`,
  footer: (v, p, m) => `${v}. 잠정 순위(점선)는 적격 문헌이 ${p}~${m}건이거나 단일 출판 연도의 문헌만 있는 경우이며 Zone을 부여하지 않습니다.`,
  unranked: (n, current) => ` 이 분야의 학술지 ${n}종은 인용 데이터는 있으나 순위가 없습니다(문헌 수 부족, 인용 데이터 범위 불완전 또는 분야 규모 미달)${current ? '. 해당 PNCI는 각 학술지 페이지에 표시됩니다' : ''}.`,
}
