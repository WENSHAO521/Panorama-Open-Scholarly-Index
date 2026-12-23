import type { text as en } from '../en/LogosView'

export const text: typeof en = {
  title: '标识与期刊徽标',
  description: '供期刊网站使用的 POSI 官方徽标：所有已收录期刊可使用“Indexed in POSI”徽标，经认证期刊可使用核心合集徽标。提供 SVG 与 PNG 格式、嵌入代码及使用规范。',
  lead: '被 POSI 收录的期刊可在其网站上展示 POSI 徽标。徽标分两种：一种适用于所有已收录期刊，另一种仅限入选核心合集的认证期刊。两种徽标均链接至该期刊的 POSI 页面，任何人都可在该页面核实期刊的当前状态。',
  style: { hl: '横版，浅色', hd: '横版，深色', sl: '竖版，浅色', sd: '竖版，深色', mono: '横版，黑色（印刷用）', logo: '标识', logoWhite: '标识，白色', mark: '图形标' },
  which: '如何选择徽标', indexed: 'Indexed in POSI（已收录）', core: '核心合集',
  indexedBody: '适用于 POSI 索引中的任何期刊，即所有 ISSN 已在 Crossref 注册或由 OpenAlex 描述的期刊。请将其链接至期刊的 POSI 页面。',
  findJournal: '查找您的期刊', end: '。',
  coreBodyA: '仅限当前入选', coreLink: '核心合集',
  coreBodyB: '的认证期刊使用，并须链接至该期刊的 POSI 记录。认证失效后必须撤下。其他期刊可',  apply: '申请认证',
  embed: '嵌入代码',
  embedLead: '选择您的期刊和徽标样式，然后将代码粘贴到网站的页脚或侧栏。图片由 POSI 提供，徽标设计更新时会自动同步。',
  rules: '徽标使用规范',
  ruleItems: [
    '每个徽标都须链接至该期刊本身的 POSI 页面，以便读者核实其状态。嵌入代码已包含此链接。',
    '请按原样使用文件，不得改色、重绘、拉伸、裁剪或增添内容，也不得与其他标识组合使用。',
    '横版徽标显示宽度不小于 180 像素，竖版徽标不小于 120 像素；四周留白不小于徽标高度的四分之一。',
    '深色背景上请使用深色版本；只能单色印刷时请使用黑色版本。',
    '核心合集徽标仅可在期刊处于认证有效期内展示。认证失效或被撤销后，须改用“Indexed in POSI”徽标。',
    '徽标仅表明收录与认证状态，并不表示 POSI 认可期刊的内容，也不得以此名义展示。',
  ],
  reportB: '告知我们。', reportA: '如发现徽标的使用与其所示状态不符（例如未获认证的期刊使用核心合集徽标），请通过', contact: '联系页面',
  logo: 'POSI 标识', logoLead: '用于介绍 POSI 的出版物、演示文稿和新闻稿。期刊请使用上方的期刊徽标。',
}
