/*
 * The wording of the five tool pages, in both languages.
 *
 * The tools index, the quote comparison, the cost figures page and the breadcrumb label live here rather than in the
 * route files, because one route now serves both languages and a page assembled from English
 * headings on a Chinese URL is the exact failure the rest of this site is built to prevent.
 *
 * `chrome` blocks are Record<Lang, X>, so the compiler asks for every key in both languages. The
 * one thing that is *not* here is the checklist question list, which lives with its own answers in
 * src/data/checklists.
 */
import type { Lang } from '@/i18n/config';

export type ToolsIndexPage = {
  title: string;
  titleTag: string;
  /** The short form the breadcrumb and the tools index h1 both use. */
  label: string;
  description: string;
  /** A plain first line under the H1: what the reader actually does on this page. */
  purpose: string;
  intro: string;
  countOne: string;
  countMany: string;
  /** {n} is the count of tools on the page. */
  localNote: string;
  fitHeading: string;
  fitIntro: string;
  fitSteps: { title: string; body: string }[];
  leavesHeading: string;
  leaves: { title: string; body: string }[];
  beforeHeading: string;
  before: { title: string; body: string }[];
  guidesHeading: string;
  guidesIntro: string;
  allGuides: string;
  /** Only an unbuilt tool prints this; a live tool needs no status line. */
  building: string;
  open: string;
  notLive: string;
};

export type QuotePage = {
  title: string;
  titleTag: string;
  description: string;
  h1: string;
  /** A plain first line under the H1: what the reader actually does on this page. */
  purpose: string;
  intro: string;
  howToHeading: string;
  howTo: [string, string, string, string];
  limitsHeading: string;
  limits: [string, string, string];
  outsideHeading: string;
  outsideIntro: string;
  outsideItems: [string, string, string];
  outsideLink: string;
  bandHeading: string;
  bandBody: string;
  bandCostGuide: string;
  bandQuestions: string;
};

export const TOOLS_INDEX_PAGE: Record<Lang, ToolsIndexPage> = {
  en: {
    title: 'Tools',
    titleTag: 'Surrogacy Tools: Costs, Quotes, Destinations',
    label: 'Tools',
    description:
      'Tools for intended parents: compare destinations and two agency quotes, read published cost figures, and put research questions to an agency in writing.',
    purpose:
      'What you do here: compare destinations and quotes, read the published cost figures, and turn what you find into a document you can hand to a lawyer or agency.',
    intro:
      'A guide explains a decision. The tools here work on the paper you already hold: a quote you were sent, the two countries you are choosing between, the questions a firm has not answered in writing.',
    countOne: '1 tool ready to use',
    countMany: '{n} tools ready to use',
    localNote:
      'No account, and nothing you type leaves your browser. The comparisons are gone when you close the tab, and everything else leaves your browser only as a file you download.',
    fitHeading: 'How the tools fit together',
    fitIntro: 'None of them decides for you. Each one carries a decision from reading into a conversation.',
    fitSteps: [
      {
        title: 'Read the guide behind it',
        body: 'A term you cannot place is usually defined in the guide that this tool belongs to.',
      },
      {
        title: 'Fill it with your own facts',
        body: 'Those gaps take your material: two families fill the same lines with quite different things.',
      },
      {
        title: 'Take the file into the conversation',
        body: 'Download it and bring it to the lawyer, clinic or agency, so the conversation has something specific to react to.',
      },
    ],
    leavesHeading: 'What you leave with',
    leaves: [
      {
        title: 'A shortlist on one board',
        body: 'Three places answering the same questions in the same order, so the one that cannot answer yours shows itself.',
      },
      {
        title: 'Two quotes on the same lines',
        body: 'The gap between two totals, with the lines still without a number listed beside it.',
      },
      {
        title: 'A document you fill in yourself',
        body: 'How far you have written in it is how much of the work is left.',
      },
      {
        title: 'A figure with its source and year',
        body: 'The same cost line across countries and across years, read side by side.',
      },
    ],
    beforeHeading: 'Before you start',
    before: [
      {
        title: 'Use the document, not the memory',
        body: 'Enter what the quote says rather than the total you remember from the call. The wording is what you are checking.',
      },
      {
        title: 'Write what it says before what it means',
        body: 'Put the provider’s words in first. The distance between their wording and your reading is the question to ask.',
      },
      {
        title: 'Keep the name and the date',
        body: 'An answer you cannot trace to a person and a day is a claim rather than a fact.',
      },
    ],
    guidesHeading: 'The guides behind these tools',
    guidesIntro: 'Three guides sit behind the five tools here, each one working through a decision the tool then asks you about.',
    allGuides: 'All guides',
    building: 'Coming soon',
    open: 'Open the tool',
    notLive: 'This tool is not ready yet. Its link will appear here when it is.',
  },
  zh: {
    title: '实用工具',
    titleTag: '代孕决策工具：对比报价、费用与目的地',
    label: '实用工具',
    description:
      '为准父母准备的免费核查工具：并排对比各国规则、拆解两份机构报价单、查看公开费用数据，以及下载签约前的书面提问清单。',
    purpose: '这里能帮你做的事：对比候选国家、拆解机构报价单找隐形坑，完成后可下载留存，或直接发给独立顾问免费复核。',
    intro: '指南帮您看懂底层规则，工具用来核对手头拿到的真实材料：一份机构报价单、两三个犹豫中的国家，或还没得到书面答复的关键问题。',
    countOne: '1 个工具可直接使用',
    countMany: '{n} 个免费工具可直接使用',
    localNote: '无需注册登录，您填写的内容默认只保存在本机浏览器中。除非您主动下载，或点击一键提交给独立顾问免费复核，否则不会上传任何数据。',
    fitHeading: '怎么搭配使用这些工具',
    fitIntro: '工具不替您做决定，但能帮您把模糊的担心变成清晰的核对清单。',
    fitSteps: [
      {
        title: '先读对应的指南',
        body: '遇到看不懂的费用名目或法律条款，可以先在对应的避坑指南里查清含义。',
      },
      {
        title: '填入您手头的真实信息',
        body: '把您正在考虑的国家或收到的报价单逐项填进去，漏项和风险点会自动浮出水面。',
      },
      {
        title: '下载或请顾问免费复核',
        body: '既可以下载文档带去问律师或机构，也可以一键发给我们的独立顾问免费帮忙把关。',
      },
    ],
    leavesHeading: '用完后您会得到什么',
    leaves: [
      {
        title: '一张并排对照的国家名单',
        body: '把两三个候选国家放在同一组法律和费用问题下对比，不符合条件的国家一眼筛掉。',
      },
      {
        title: '一份拆清隐形坑的报价单',
        body: '看清两份报价的总额差在哪里，以及对方故意没写进总价的待核实项目。',
      },
      {
        title: '一份可反复核对的书面清单',
        body: '哪些问题已经得到机构书面确认、哪些还在含糊其辞，进度一目了然。',
      },
      {
        title: '带年份与出处的公开费用参考',
        body: '横向查看不同国家同类费用的公开数据，判断手头报价是否偏离正常区间。',
      },
    ],
    beforeHeading: '使用前的小建议',
    before: [
      {
        title: '以书面报价为准，不要凭记忆填',
        body: '请照着机构发来的正式报价文件逐行填写，不要只填电话或微信里口头说的打包价。',
      },
      {
        title: '先记录原文，再核对边界',
        body: '把对方的原话记下来，原文表述和您理解之间的落差，往往就是最容易产生额外收费的地方。',
      },
      {
        title: '保留答复人和日期',
        body: '关键承诺尽量通过邮件或文字留痕，记下对方姓名和日期，后续签约时更有底气。',
      },
    ],
    guidesHeading: '搭配阅读的核心指南',
    guidesIntro: '这 5 个工具背后对应着 3 篇最常被问到的核心指南，建议配合阅读。',
    allGuides: '查看全部指南',
    building: '即将上线',
    open: '打开工具',
    notLive: '该工具正在筹备中，上线后会在此开放入口。',
  },
};

/**
 * Every word the comparison tool prints, including the ones its script assembles after the page
 * has loaded. The script is one bundle shared by both languages, so its copy has to arrive through
 * the DOM rather than be written into it, and a status label hardcoded in English would be the only
 * English on a Chinese row.
 *
 * `items` is the fixed set of rows the table is printed with: the costs a surrogacy quote is
 * usually built from are known in advance, so the tool asks the reader to fill two columns
 * instead of assembling the grid first.
 */
export type QuoteChrome = {
  stays: string;
  currency: string;
  /** Sits under the currency selector: one amount column, so every quote must be stated in it. */
  currencyNote: string;
  currencies: string[];
  download: string;
  reviewCta: string;
  reviewNote: string;
  reviewHeading: string;
  reviewEmptyPrefill: string;
  reviewMissingLabel: string;
  reviewExcludedLabel: string;
  reset: string;
  /** Explains that typing an amount includes the line, and what a blank line means. */
  statusHint: string;
  addPlan: string;
  removePlan: string;
  /** {done} and {total}. */
  progress: string;
  lineItem: string;
  /** {letter} is A or B. */
  quoteName: string;
  /** {item} and {plan}. */
  srScope: string;
  statusIn: string;
  statusOut: string;
  statusVerify: string;
  /** Used in the file when an item is marked included but has no amount. */
  amountMissing: string;
  /** {n} is the count, {s} the plural suffix. */
  unconfirmed: string;
  notIncluded: string;
  unreadable: string;
  pluralS: string;
  oneS: string;
  totalLabel: string;
  totalHint: string;
  diffHeading: string;
  diffBody: string;
  footer: string;
  exportTool: string;
  savedLine: string;
  exportNote: string;
  totalLine: string;
  totalLineOne: string;
  diffLine: string;
  exportFooter: string;
  exportFilename: string;
  /** The fixed items of the table, which is content and so is translated. */
  items: [string, string, string, string, string, string, string, string, string];
};

export const QUOTE_CHROME: Record<Lang, QuoteChrome> = {
  en: {
    stays:
      'Your entries stay in your browser while you work. Nothing is uploaded unless you explicitly choose to send a summary to an advisor for review.',
    currency: 'Currency',
    currencyNote: 'One currency for every quote. Convert a quote stated in another before you enter it, so the totals stay comparable.',
    currencies: ['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'THB', 'INR', 'UAH', 'COP'],
    download: 'Download this table',
    reviewCta: 'Request a free quote review',
    reviewNote: 'Want an independent advisor to spot missing fees or unusual items in this quote? Send your summary directly to the review form.',
    reviewHeading: 'Quote comparison summary',
    reviewEmptyPrefill: 'I have an agency surrogacy quote and would like an independent advisor to check it for missing or hidden costs.',
    reviewMissingLabel: 'To check / not listed',
    reviewExcludedLabel: 'Marked not included',
    reset: 'Clear the amounts',
    statusHint:
      'Type an amount and that line counts as included in the total. Choose Not included where the quote excludes a line. Leave the amount blank where the quote does not mention it.',
    addPlan: 'Add a second quote',
    removePlan: 'Remove quote B',
    progress: '{done} of {total} filled',
    lineItem: 'Line item',
    quoteName: 'Quote {letter}',
    srScope: 'Scope for {item}, {plan}',
    statusIn: 'Included',
    statusOut: 'Not included',
    statusVerify: 'To check',
    amountMissing: 'amount not stated',
    unconfirmed: '{n} item{s} left out of the total',
    notIncluded: '{n} marked not included',
    unreadable: '{n} amount{s} could not be read; write it as a plain number, without a currency symbol or a range',
    pluralS: 's',
    oneS: '',
    totalLabel: 'Total so far',
    totalHint: 'Lines left blank or marked not included stay out of this total.',
    diffHeading: 'Difference between the two totals so far',
    diffBody:
      'A gap between two totals is not a cost difference until the scope matches. Check what each quote includes, what it excludes, when payments fall due and what happens on a refund, then compare again.',
    footer: 'These nine lines cover what a quote usually names, not everything a program costs.',
    exportTool: 'SurrogacyBase agency quote comparison',
    savedLine: 'Filled in on',
    exportNote: 'Written from the quotes on screen. Totals exclude lines that are blank or marked not included.',
    totalLine: 'Totals',
    totalLineOne: 'Total',
    diffLine: 'Difference',
    exportFooter:
      'From SurrogacyBase. A difference between two totals is not a cost difference until the scope behind each number matches.',
    exportFilename: 'surrogacy-quote-comparison.md',
    items: [
      'Agency program fee',
      'Surrogate compensation',
      'Independent legal counsel (both sides)',
      'IVF clinic and medication',
      'Escrow administration',
      'Life insurance for the surrogate',
      'Maternity garment and travel costs',
      'Parentage order or court filing',
      'Contingency reserve',
    ],
  },
  zh: {
    stays:
      '您填写的金额默认只保留在当前浏览器中，关闭即清除。只有当您主动下载，或点击下方按钮提交给独立顾问免费审核时，摘要才会发出。',
    currency: '货币',
    currencyNote: '对比两份报价时请统一换算为同一种货币，合计金额才具备可比性。',
    currencies: ['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'THB', 'INR', 'UAH', 'COP'],
    download: '下载对比表格',
    reviewCta: '请独立顾问免费审核这份报价',
    reviewNote: '不确定报价里有哪些隐形收费或漏列项？点击即可把当前对比摘要带入表单，由独立顾问免费帮您复核。',
    reviewHeading: '机构报价对比摘要',
    reviewEmptyPrefill: '我手里有一份代孕机构报价单，希望请独立顾问免费帮我核查有没有遗漏项或隐形收费。',
    reviewMissingLabel: '待核查/未提及',
    reviewExcludedLabel: '明确不含',
    reset: '清空金额',
    statusHint: '填入金额后该项会自动计入合计；报价明确写着不含的请选「不包含」；报价单根本没提到的项目金额留空即可。',
    addPlan: '添加第二份报价',
    removePlan: '移除报价 B',
    progress: '已填 {done}/{total} 项',
    lineItem: '条目',
    quoteName: '报价 {letter}',
    srScope: '{plan}中「{item}」的范围',
    statusIn: '包含',
    statusOut: '不包含',
    statusVerify: '待核查',
    amountMissing: '未填金额',
    unconfirmed: '{n} 项未计入合计',
    notIncluded: '{n} 项明确不包含',
    unreadable: '{n} 项金额无法识别，请以纯数字填写，不含货币符号，亦不含区间',
    pluralS: '',
    oneS: '',
    totalLabel: '当前合计',
    totalHint: '留空或标为不包含的项目不计入本合计。',
    diffHeading: '两项当前合计之间的差额',
    diffBody:
      '在范围一致之前，两项总额之间的差距并不构成成本差异。请先核对每份报价的包含项与除外项、付款到期时点，以及退款处理方式，随后再作比较。',
    footer: '上述九项覆盖报价通常载明的成本，并不构成一项方案的全部开销。',
    exportTool: 'SurrogacyBase 机构报价对比',
    savedLine: '填写于',
    exportNote: '依据屏幕上当前的报价生成。留空或标为不包含的项目不计入合计。',
    totalLine: '合计',
    totalLineOne: '合计',
    diffLine: '差额',
    exportFooter: '出自 SurrogacyBase。于两份报价的范围一致之前，总额之差并不等同于成本差异。',
    exportFilename: 'surrogacy-quote-comparison-zh.md',
    items: [
      '机构方案费',
      '代孕者补偿',
      '独立法律顾问（双方）',
      '试管诊所与药物',
      '资金托管费',
      '代孕者人寿保险',
      '孕期着装与差旅费用',
      '亲权裁定或法院立案',
      '备用金',
    ],
  },
};
export const QUOTE_PAGE: Record<Lang, QuotePage> = {
  en: {
    title: 'Agency quote comparison',
    titleTag: 'Compare Two Surrogacy Agency Quotes',
    description:
      'Compare one or two surrogacy quotes across the same nine costs: what each includes, what it leaves out, and why a gap in totals is not a cost difference.',
    h1: 'Agency quote comparison',
    purpose:
      'What you do here: type the amounts from your quote into nine fixed cost lines and see what each total still leaves out.',
    intro:
      'Two quotes differ less because one agency is cheaper than because one counts things the other left out. Start with the quote you have.',
    howToHeading: 'How to use it',
    howTo: [
      'Fill against the document in front of you, one line at a time, rather than against the package total the agency named.',
      'Read a blank as "this quote did not name the line", not as "this line costs nothing".',
      'Add the second quote when it arrives; taking it away again leaves the first one untouched.',
      'Download the table and bring it to the agency. The lines still blank are the questions to ask.',
    ],
    limitsHeading: 'What this tool will not do',
    limits: [
      'It does not judge whether a price is fair. That depends on the services behind it and the market it sits in.',
      'It does not read the contract for you. "Included" covers different scopes at different firms, which is what the downloaded table is for.',
      'It records only what a quote puts in writing. A figure you were told on a call has no place in this table until the document states it.',
    ],
    outsideHeading: 'What usually sits outside the nine lines',
    outsideIntro:
      'A total can be complete on its own terms and still not be a budget. These are the costs that most often fall outside a package price, and each one has a payee you can name.',
    outsideItems: [
      'Medical scope that follows the treatment: a second transfer, donor eggs or sperm, pharmacy and monitoring, a repeated screening, prenatal care, delivery and neonatal care are often billed as they occur or by another provider.',
      'Legal and administrative work: independent counsel for the carrier, court and filing costs, escrow administration, registration, translation and apostille each have their own payee.',
      'Travel and reimbursable expenses: trips, length of stay, the carrier\'s reimbursable expenses and the receipts behind them sit outside a program fee, and in some countries a court must authorise anything beyond those expenses.',
    ],
    outsideLink: 'Read the twelve costs that sit outside a quote',
    bandHeading: 'Reading a quote is one part of the decision',
    bandBody:
      'The cost guide explains what normally sits inside a surrogacy budget and what is commonly excluded from it.',
    bandCostGuide: 'Cost guide',
    bandQuestions: 'Ask before you sign',
  },
  zh: {
    title: '机构报价对比',
    titleTag: '机构报价对比：并列查看九项成本',
    description:
      '将一份或两份代孕报价对应于同一组九项成本：各自包含与不含哪些项目，以及总额之差为何尚不构成成本差异。',
    h1: '机构报价对比',
    purpose: '本页用途：将您收到的一份或两份报价中的金额填入九项固定成本条目，并据此识别各合计尚未涵盖的内容。',
    intro:
      '两份报价之间存在差异，很少源于一家的价格更低，而更多源于一项成本在一份中计入、在另一份中未计入。请自您现有的那份报价开始。',
    howToHeading: '使用方法',
    howTo: [
      '应逐项对照手头文件填写，不得按机构报出的方案总额填写。',
      '条目留空表示「该报价未提及此项」，而非「此项不产生费用」。',
      '第二份报价到达后再行并入；移除它不会影响第一份已填入的内容。',
      '下载本表并与机构逐项核对：仍留空的各行，即为应予提出的问题。',
    ],
    limitsHeading: '本工具不承担的事项',
    limits: [
      '本工具不判断价格是否合理；该项判断取决于其背后的服务与所属市场。',
      '本工具不代您审阅合同；「包含」在不同机构所涵盖的范围往往不同，所下载的表格即为呈现该项差异之用。',
      '本工具仅记录报价以书面形式载明的内容；通话中获知的数字，未经文件载明即不得录入。',
    ],
    outsideHeading: '通常位于上述九项之外的成本',
    outsideIntro: '一项总额可能在其自身范围内完整，却仍不构成预算。下列成本最常位于方案报价之外，且每一项均有得以指明的收款方。',
    outsideItems: [
      '随治疗进程发生的医疗项目：第二次移植、供卵或供精、药物与监测、需重做的筛查、孕期保健、分娩与新生儿护理，往往按实际发生结算，或由另一主体另行开票。',
      '法律与行政事项：代孕者的独立法律顾问、法院与立案费用、资金托管、登记、翻译与认证，每一项各有其收款方。',
      '出行与可报销费用：行程、停留时长、代孕者的可报销费用及其对应票据，均位于方案费之外；在部分国家，超出该等费用的部分还须经法院批准。',
    ],
    outsideLink: '阅读报价之外的十二项成本',
    bandHeading: '阅读报价仅构成决定的一部分',
    bandBody: '费用指南说明代孕预算通常包含的项目，以及通常被排除的项目。',
    bandCostGuide: '费用指南',
    bandQuestions: '签约前应提出的问题',
  },
};

/**
 * The cost figures page. The amounts, currencies and years are data in src/data/jurisdictions and are
 * identical in both languages, and the labels a destination page already prints beside a figure (the line
 * names, the column heads, the year, the date a source was read) come from UI[lang], so what is written
 * here is only the wording this page has no twin for.
 */
export type CostToolPage = {
  title: string;
  titleTag: string;
  description: string;
  h1: string;
  /** A plain first line under the H1: what the reader actually does on this page. */
  purpose: string;
  lede: string;
  /** The line beside the document icon: what this page adds to a figure, which is nothing. */
  note: string;
  groupsHeading: string;
  groupsIntro: string;
  /** The one column head a destination page has no reason to carry. */
  destinationHead: string;
  /** {date} is when the source was read; printed under the source in a table cell. */
  sourceChecked: string;
  /** Under a line whose every figure came from one source. */
  singleSource: string;
  /** Under a line no source has put a figure on. */
  noFigure: string;
  emptyHeading: string;
  emptyBody: string;
  closing: { heading: string; body: string; links: [string, string, string] };
};

export const COST_TOOL_PAGE: Record<Lang, CostToolPage> = {
  en: {
    title: 'Published cost figures',
    titleTag: 'Published Surrogacy Cost Figures',
    description:
      'Surrogacy cost figures grouped by the cost line they cover: whole program, medical step, carrier compensation, each with its source and the year it describes.',
    h1: 'Published cost figures',
    purpose: 'What you do here: look up a cost line and read every published figure that sits under it.',
    lede: 'A destination page shows the one figure that stands out there; the list here holds them all, one row per cost line.',
    note: 'Every figure was published by a named source, in the currency that source wrote it in, for the year the row states.',
    groupsHeading: 'Every published figure, by the line it covers',
    groupsIntro:
      'Figures under one line come from different countries, years and currencies. They can be read against each other; they cannot be added, and none of them is an average computed here.',
    destinationHead: 'Destination',
    sourceChecked: 'Source checked {date}',
    singleSource: 'Only one source has published a figure for this line.',
    noFigure: 'No source has published a figure for this line.',
    emptyHeading: 'Where no figure is published',
    emptyBody:
      'These destinations publish no cost figure. Their pages state what may be paid there under the local rules; the numbers themselves live in a quote, not in the law.',
    closing: {
      heading: 'What a published figure is for',
      body: 'A figure from a source is a reference point, not a budget. Set it against the matching line in your own quote and the gap between the two is the question to put to the provider.',
      links: ['How to read a surrogacy cost', 'Why no average exists', 'Compare two quotes'],
    },
  },
  zh: {
    title: '已公布的费用数据',
    titleTag: '费用数据：按条目与来源查看',
    description: '按费用条目分组的代孕费用数据：整体方案、医疗环节、支付给代孕者的款项，每一数字均标明公布来源与对应年份。',
    h1: '已公布的费用数据',
    purpose: '本页用途：查阅某项费用条目，并读出其下所有已公布的数字。',
    lede: '目的地页面仅呈现当地最突出的一项费用数据；此处将其全部列出，每一费用条目占一行。',
    note: '每一项均由具名来源公布，沿用该来源所载币种，并对应该行标明的年份。',
    groupsHeading: '按费用条目分组',
    groupsIntro: '同一条目下的数字来自不同国家、年份与币种：可作对照阅读，不得相加；此处亦不存在计算得出的平均值。',
    destinationHead: '目的地',
    sourceChecked: '核查于 {date}',
    singleSource: '该条目仅有一个来源公布过数据。',
    noFigure: '目前尚无来源为该条目公布费用数据。',
    emptyHeading: '暂无已公布数据的目的地',
    emptyBody: '以下目的地未公布费用数据。相关记录已载明当地规则允许支付的项目；具体数额见于报价，而非法律。',
    closing: {
      heading: '上述数字的对照用途',
      body: '来源公布的数字系参照点，而非预算。将其与您报价中的同类条目并列后，两者之间的差距即为应向对方提出的问题。',
      links: ['如何阅读代孕费用数据', '为什么不存在平均费用', '对比两份报价'],
    },
  },
};



