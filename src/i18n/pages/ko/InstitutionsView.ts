import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: '연구 기관',
  intro: 'Research Organization Registry(ROR)에서 대학, 연구소, 연구비 지원 기관 및 기타 연구 조직을 검색합니다. 각 기관에는 영구 ROR ID가 있습니다. 레코드는 ROR에 기록된 그대로 표시하며, POSI는 기관의 순위를 매기거나 레코드를 병합하지 않습니다. ROR ID를 붙여 넣을 수도 있습니다.',
  placeholder: '기관명 또는 ROR ID', search: '검색',
  loading: 'ROR 검색 중…', error: 'ROR가 응답하지 않았습니다. 결과가 없는 것이 아니라 알 수 없는 상태입니다. 다시 검색할 수 있습니다.',
  none: '해당 이름과 일치하는 ROR 레코드가 없습니다.', notFound: '해당 ID의 ROR 레코드가 없습니다.',
  results: 'ROR 레코드 {n}건', page: '{page}페이지', previous: '이전', next: '다음',
  empty: 'ROR를 검색하려면 기관명을 입력하십시오.',
  types: '유형', place: '소재지', established: '설립 연도', status: '상태',
  alsoKnown: '다른 기록 이름', website: '웹사이트', domains: '도메인',
  externalIds: '기타 식별자', relationships: '관계',
  source: '출처: ROR(api.ror.org), CC0. 검색어는 브라우저에서 ROR로만 전송됩니다.',
}
