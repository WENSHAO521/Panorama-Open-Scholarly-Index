// Words for the conflict-of-interest notice on journal records and the review sections of /coi/.
import type { Locale } from './config'

export interface GovernanceWords {
  operator: string
  partner: (name: string) => string
  sameRules: string
  notReviewed: string
  reviewed: string
  coi: string
  reviewTitle: string
  reviewNone: string
  reviewDone: string
  reviewer: string
  registers: string
  partnerTitle: string
  partnerIntro: string
  journal: string
}

export const GOVERNANCE_WORDS: Record<Locale, GovernanceWords> = {
  en: {
    operator: 'Panorama Scholarly Group publishes both this journal and POSI.',
    partner: name => `${name}, the publisher of this journal, is a publishing partner of POSI.`,
    sameRules: 'The journal is evaluated under the same rules as every other journal.',
    notReviewed: 'These results have not yet been independently reviewed.',
    reviewed: 'These results have been independently reviewed.',
    coi: 'Conflict of interest',
    reviewTitle: 'Independent review',
    reviewNone: 'No one outside POSI has yet reviewed its methods or the results of the journals listed on this page. Until that happens, these results are marked as not yet independently reviewed.',
    reviewDone: 'A reviewer outside POSI has reviewed the results of the journals listed on this page.',
    reviewer: 'The reviewer must have no employment, editorial or financial connection with Panorama Scholarly Group or its partner. The report will be published whatever it concludes.',
    registers: 'Governance rules and registers',
    partnerTitle: 'Journals of POSI’s publishing partner',
    partnerIntro: 'Asia Technology Research Institute is a publishing partner of POSI. Its journals in the Core Collection are evaluated under the same rules.',
    journal: 'Journal',
  },
  'zh-Hans': {
    operator: 'Panorama Scholarly Group 既出版本刊，也出版 POSI。',
    partner: name => `本刊的出版商 ${name} 是 POSI 的出版合作伙伴。`,
    sameRules: '本刊与其他所有期刊按相同规则评估。',
    notReviewed: '这些结果尚未经独立复核。',
    reviewed: '这些结果已经独立复核。',
    coi: '利益冲突声明',
    reviewTitle: '独立复核',
    reviewNone: 'POSI 的评估方法及本页所列期刊的结果，尚未由 POSI 以外的人员复核。在完成复核之前，这些结果均标示为尚未经独立复核。',
    reviewDone: '本页所列期刊的结果已由 POSI 以外的复核人复核。',
    reviewer: '复核人不得与 Panorama Scholarly Group 或其合作伙伴存在雇佣、编辑或财务关系。无论结论如何，复核报告都会公开。',
    registers: '治理规则与登记册',
    partnerTitle: 'POSI 出版合作伙伴的期刊',
    partnerIntro: 'Asia Technology Research Institute 是 POSI 的出版合作伙伴。其列入核心合集的期刊按相同规则评估。',
    journal: '期刊',
  },
  'zh-Hant': {
    operator: 'Panorama Scholarly Group 既出版本刊，也出版 POSI。',
    partner: name => `本刊的出版商 ${name} 是 POSI 的出版合作夥伴。`,
    sameRules: '本刊與其他所有期刊按相同規則評估。',
    notReviewed: '這些結果尚未經獨立複核。',
    reviewed: '這些結果已經獨立複核。',
    coi: '利益衝突聲明',
    reviewTitle: '獨立複核',
    reviewNone: 'POSI 的評估方法及本頁所列期刊的結果，尚未由 POSI 以外的人員複核。在完成複核之前，這些結果均標示為尚未經獨立複核。',
    reviewDone: '本頁所列期刊的結果已由 POSI 以外的複核人複核。',
    reviewer: '複核人不得與 Panorama Scholarly Group 或其合作夥伴存在僱傭、編輯或財務關係。無論結論如何，複核報告都會公開。',
    registers: '治理規則與登記冊',
    partnerTitle: 'POSI 出版合作夥伴的期刊',
    partnerIntro: 'Asia Technology Research Institute 是 POSI 的出版合作夥伴。其列入核心合集的期刊按相同規則評估。',
    journal: '期刊',
  },
  ko: {
    operator: 'Panorama Scholarly Group은 이 학술지와 POSI를 모두 발행합니다.',
    partner: name => `이 학술지의 출판사인 ${name}은(는) POSI의 출판 협력 기관입니다.`,
    sameRules: '이 학술지는 다른 모든 학술지와 동일한 규칙으로 평가합니다.',
    notReviewed: '이 결과는 아직 독립적인 검토를 거치지 않았습니다.',
    reviewed: '이 결과는 독립적인 검토를 거쳤습니다.',
    coi: '이해 상충 공개',
    reviewTitle: '독립 검토',
    reviewNone: 'POSI의 평가 방법과 이 페이지에 나열된 학술지의 결과는 아직 POSI 외부 인사의 검토를 받지 않았습니다. 검토가 끝날 때까지 이 결과에는 독립적인 검토를 거치지 않았다고 표시합니다.',
    reviewDone: '이 페이지에 나열된 학술지의 결과는 POSI 외부 검토자의 검토를 받았습니다.',
    reviewer: '검토자는 Panorama Scholarly Group 또는 그 협력 기관과 고용, 편집 또는 재정 관계가 없어야 합니다. 검토 보고서는 결론과 관계없이 공개합니다.',
    registers: '거버넌스 규칙 및 등록부',
    partnerTitle: 'POSI 출판 협력 기관의 학술지',
    partnerIntro: 'Asia Technology Research Institute는 POSI의 출판 협력 기관입니다. 핵심 컬렉션에 포함된 이 기관의 학술지는 동일한 규칙으로 평가합니다.',
    journal: '학술지',
  },
  fr: {
    operator: 'Panorama Scholarly Group publie à la fois cette revue et POSI.',
    partner: name => `${name}, éditeur de cette revue, est un partenaire de publication de POSI.`,
    sameRules: 'La revue est évaluée selon les mêmes règles que toutes les autres.',
    notReviewed: 'Ces résultats n’ont pas encore fait l’objet d’un examen indépendant.',
    reviewed: 'Ces résultats ont fait l’objet d’un examen indépendant.',
    coi: 'Conflits d’intérêts',
    reviewTitle: 'Examen indépendant',
    reviewNone: 'Aucune personne extérieure à POSI n’a encore examiné ses méthodes ni les résultats des revues énumérées sur cette page. D’ici là, ces résultats portent la mention qu’ils n’ont pas encore fait l’objet d’un examen indépendant.',
    reviewDone: 'Une personne extérieure à POSI a examiné les résultats des revues énumérées sur cette page.',
    reviewer: 'L’examinateur ne doit avoir aucun lien d’emploi, éditorial ou financier avec Panorama Scholarly Group ou son partenaire. Le rapport sera publié quelles que soient ses conclusions.',
    registers: 'Règles de gouvernance et registres',
    partnerTitle: 'Revues du partenaire de publication de POSI',
    partnerIntro: 'Asia Technology Research Institute est un partenaire de publication de POSI. Ses revues présentes dans la Collection principale sont évaluées selon les mêmes règles.',
    journal: 'Revue',
  },
  es: {
    operator: 'Panorama Scholarly Group publica tanto esta revista como POSI.',
    partner: name => `${name}, la editorial de esta revista, es socio editorial de POSI.`,
    sameRules: 'La revista se evalúa con las mismas reglas que todas las demás.',
    notReviewed: 'Estos resultados aún no han sido objeto de una revisión independiente.',
    reviewed: 'Estos resultados han sido objeto de una revisión independiente.',
    coi: 'Conflicto de intereses',
    reviewTitle: 'Revisión independiente',
    reviewNone: 'Ninguna persona ajena a POSI ha revisado todavía sus métodos ni los resultados de las revistas enumeradas en esta página. Hasta entonces, estos resultados llevan la indicación de que aún no han sido objeto de una revisión independiente.',
    reviewDone: 'Una persona ajena a POSI ha revisado los resultados de las revistas enumeradas en esta página.',
    reviewer: 'La persona que realice la revisión no debe tener ningún vínculo laboral, editorial ni económico con Panorama Scholarly Group ni con su socio. El informe se publicará sea cual sea su conclusión.',
    registers: 'Reglas de gobernanza y registros',
    partnerTitle: 'Revistas del socio editorial de POSI',
    partnerIntro: 'Asia Technology Research Institute es socio editorial de POSI. Sus revistas de la Colección Principal se evalúan con las mismas reglas.',
    journal: 'Revista',
  },
  ja: {
    operator: 'Panorama Scholarly Group は、本誌と POSI の両方を発行しています。',
    partner: name => `本誌の出版社である ${name} は、POSI の出版パートナーです。`,
    sameRules: '本誌は、他のすべての学術誌と同じ規則で評価しています。',
    notReviewed: 'これらの結果は、まだ独立した審査を受けていません。',
    reviewed: 'これらの結果は、独立した審査を受けています。',
    coi: '利益相反の開示',
    reviewTitle: '独立審査',
    reviewNone: 'POSI の評価方法と本ページに掲載する学術誌の結果は、まだ POSI の外部の者による審査を受けていません。審査が完了するまで、これらの結果には独立した審査を受けていない旨を表示します。',
    reviewDone: '本ページに掲載する学術誌の結果は、POSI の外部の審査者による審査を受けています。',
    reviewer: '審査者は、Panorama Scholarly Group およびそのパートナーと雇用、編集または財務上の関係があってはなりません。審査報告書は、結論にかかわらず公開します。',
    registers: 'ガバナンス規則と登録簿',
    partnerTitle: 'POSI の出版パートナーの学術誌',
    partnerIntro: 'Asia Technology Research Institute は POSI の出版パートナーです。コアコレクションに収録された同機関の学術誌は、同じ規則で評価しています。',
    journal: '学術誌',
  },
}
