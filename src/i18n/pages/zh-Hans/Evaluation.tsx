import type { PqfStatus } from '@/lib/evaluation/rules'
import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'

export const badge: typeof en.badge = {
  notYetRanked: '尚未排名', provisional: '暂定 ', provisionalTip: '暂定。',
  quartileTitle: 'POSI 引文分区，依据期刊在其 PSC 类别内的 PNCI 百分位划定。',
  noZone: '无 Zone', zoneTitle: (z, share) => `POSI Zone ${z}：按 PNCI 百分位位于期刊所属 PSC 类别的${share}`,
  zoneProvisional: '（暂定：类别内期刊数为 30–49 种）',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '后 50%' },
  status: {
    official: '正式', provisional: '暂定', insufficient_items: '数据不足', insufficient_category: '类别规模不足',
    incomplete_coverage: '引文覆盖不完整', observation: '观察期', not_available: '尚未排名',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: '引文窗口内无合格的可引文献',
  citation_coverage_below_90: '获取到引文数据的合格文献不足 90%',
  fewer_than_10_items: '合格的可引文献少于 10 篇',
  no_pnci: '尚未计算 PNCI',
  no_rankable_category: '无高置信度 PSC 类别（多学科或暂定分类）',
  fewer_than_20_items: '合格的可引文献少于 20 篇',
  fewer_than_2_publication_years: '合格文献仅来自单一出版年份',
  category_below_20: '该 PSC 类别中可排名期刊少于 20 种',
}
const PQF: Record<PqfStatus, string> = { eligible: '符合条件', review_required: '需复核', insufficient_evidence: '证据不足', not_eligible: '不符合条件' }

export const panel: typeof en.panel = {
  notAvailable: '暂无',
  ajrTitle: 'AJR 评级：依据期刊生命周期给出的绝对评级，并非分区', rating: r => `评级 ${r}`,
  coreCollection: '核心合集', status: '状态', certified: '符合条件，已认证', notCertified: '已收录，未认证',
  pqfScore: 'PQF 得分', notAssessed: '未评估', eligibility: '资格', pqfStatus: s => (s ? PQF[s] : '未评估'),
  pqfDisclaimer: 'PQF 是资格与质量框架评估，并非引文排名指标，不决定引文分区或 POSI Zone。',
  pcsDisclaimer: 'PCS 是补充性引文指标，不决定 POSI 官方引文排名、引文百分位、引文分区或 POSI Zone。',
  quartileTooltip: badge.quartileTitle,
  devRating: '期刊发展评级', lifecycle: '生命周期', model: { Observation: '观察期', 'AJR-E': '早期期刊评级', 'AJR-M': '成熟期刊评级' },
  months: n => `首次出版至今 ${n} 个月`,
  provisionalScore: '暂定分值：证据覆盖率低于正式阈值',
  observationModel: '观察期', observation: '观察期', ajrmNotYet: 'AJR-M：尚未评级', ajrmNot: 'AJR-M：未评级', notRated: '未评级', notYetRated: '尚未评级',
  rated: '评级日期', reRated: '核心合集期刊每月重新评级',
  citationPerformance: '引文表现', method: '方法', notComputed: '未计算',
  pcsNote: '补充指标，不决定排名、分区或 Zone', eligibleItems: '合格文献数',
  coverage: c => `引文覆盖率 ${c}`, pscRank: 'PSC 引文排名', percentile: '百分位', citationQuartile: '引文分区',
  noZoneProvisional: '暂定排名不划定 Zone', noZoneSmall: '无 Zone：该类别已排名期刊少于 30 种',
  rankingStatus: '排名状态', snapshot: '快照', notYetGenerated: '尚未生成', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `合格文献 ${Math.round(items)} 篇`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('zh-Hans', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('zh-Hans', d) : '尚未生成'),
  rankIn: (rank, cat) => <>{rank}（{cat}）</>,
  passed: '已依据 POSI 质量框架通过编辑评审。', listed: '已列入期刊目录。认证须经申请。',
  apply: '申请认证', whatPqf: 'PQF 评估内容',
  autoPqf: (score, version) => <>自动预筛结果：{score}（{version}），并非入选决定。</>,
  pqfFramework: '资格评估框架，并非引文指标。', ajrLifecycle: 'AJR 生命周期评级', aboutAjr: '关于 AJR', ratedOn: d => ` · 评级于 ${d}`,
  provisionalScoreEnd: '。', citationRanking: '引文排名', rankingMethod: '排名方法',
  inCategory: (cat, p) => <>所属类别：{cat} · 百分位 {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: '暂无',
  itemsCount: n => `合格文献 ${n} 篇`, itemsNA: '合格文献数暂无', coverageShort: c => ` · 覆盖率 ${c}`,
  snapshotLine: s => `快照：${s}`, notYetGeneratedLower: '尚未生成', stop: '。',
  categoryName: (id, name) => subjectName('zh-Hans', id, name),
}

export const pending: typeof en.pending = {
  title: '首个排名版本正在编制中',
  body: '依据 POSI-EVAL-1.0（PNCI-1.0）编制的首个引文排名版本，将在下一个数据周期依据篇级引文数据计算。在此之前，所有期刊均无排名、引文分区或 POSI Zone。',
  note: '此前基于 PCS 的分区（PCS-Q）已于 2026 年 9 月 28 日停用：PCS 仅为补充指标，不再决定任何排名、分区或 Zone。',
}
