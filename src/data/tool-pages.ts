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
      'Compare countries and agency quotes side by side, check public cost numbers, and export a clean sheet you can actually hand to a lawyer or agency.',
    intro:
      'Guides explain the rules. These tools are for the paper already sitting in front of you: a quote someone sent over, two countries you can’t choose between, or the questions a firm keeps dodging in calls.',
    countOne: '1 tool ready to use',
    countMany: '{n} tools ready to use',
    localNote:
      'No signup, and nothing you type leaves your browser. Close the tab and it’s gone, unless you download it or choose to send it over.',
    fitHeading: 'How these five tools work together',
    fitIntro: 'None of them makes the call for you. They just turn vague worries into something concrete you can bring into a real conversation.',
    fitSteps: [
      {
        title: 'Check the guide if a term looks unfamiliar',
        body: 'If a line item or legal phrase makes no sense, the guide linked next to the tool explains what it actually means.',
      },
      {
        title: 'Plug in your own numbers and countries',
        body: 'Two families rarely fill the same sheet the same way. Once your actual quote or shortlist goes in, the gaps show up on their own.',
      },
      {
        title: 'Take the exported file into the next call',
        body: 'Download it and hand it to your lawyer, clinic, or agency. It’s much harder for someone to brush past a question sitting in black and white.',
      },
    ],
    leavesHeading: 'What you actually walk away with',
    leaves: [
      {
        title: 'Your shortlist on one screen',
        body: 'Two or three countries answering the exact same questions, so the one that doesn’t fit stands out right away.',
      },
      {
        title: 'Two quotes forced onto the same nine lines',
        body: 'You see the real gap between two totals, plus every line a firm quietly left off the sheet.',
      },
      {
        title: 'A working checklist you own',
        body: 'Whatever is still blank in your file is the work that isn’t done yet.',
      },
      {
        title: 'Published numbers with their year and source attached',
        body: 'The same cost bucket across countries and years, without anyone mashing them into a fake average.',
      },
    ],
    beforeHeading: 'Three habits that make these way more useful',
    before: [
      {
        title: 'Copy from the PDF, not your memory',
        body: 'Type what the written quote actually says, not the ballpark total someone threw out on a call.',
      },
      {
        title: 'Write down their exact words first',
        body: 'Put the firm’s own phrasing on the sheet before interpreting it. The gap between what they wrote and what you assumed is usually where extra bills come from.',
      },
      {
        title: 'Note who answered and what day they said it',
        body: 'An answer with no name and no date is just a sales line. Six months later, you’ll want to know who told you that.',
      },
    ],
    guidesHeading: 'The three guides behind these tools',
    guidesIntro: 'If you want the full context before filling anything out, start with these three.',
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
    purpose: '对比备选国家、把机构报价单拆开看漏项，填完可以下载留底，或者直接发给我们帮你看一遍。',
    intro: '指南讲的是规矩，这些工具是给你处理手头现成材料的：刚收到的报价单、纠结中的两三个国家，或者机构在电话里一直含糊带过的问题。',
    countOne: '1 个工具可以直接用',
    countMany: '{n} 个工具可以直接用',
    localNote: '不用注册登录，填的东西全留在你自己浏览器里。只要你不点下载或主动发给我们复核，什么都不会传出来。',
    fitHeading: '这几个工具怎么搭着用',
    fitIntro: '工具替不了你拿主意，但能把脑子里一团乱的担心，变成一张可以直接拿去问人的清单。',
    fitSteps: [
      {
        title: '有词看不懂，先翻对应的指南',
        body: '报价里的名目或者法律说法摸不准意思，先看旁边那篇对应的指南。',
      },
      {
        title: '把你手里的真实情况填进去',
        body: '别看大概，把你正在纠结的国家或收到的报价单逐条填进去，漏了哪一块马上就露出来了。',
      },
      {
        title: '存成文件带去谈，或者发我们一起看',
        body: '下载下来带去问律师和机构，白纸黑字摆在桌上，对方没那么容易打太极；拿不准也可以发我们免费过一眼。',
      },
    ],
    leavesHeading: '填完手里能拿到什么',
    leaves: [
      {
        title: '一张排在一起的国家对比表',
        body: '把两三个备选国家放在同一套问题下面看，不合条件的很快就能划掉。',
      },
      {
        title: '一张把漏项标出来的报价表',
        body: '两份报价总价差在哪、哪家把该花的钱偷偷省在表外了，一眼就能看明白。',
      },
      {
        title: '一份自己留底的核对清单',
        body: '哪些已经拿到书面答复，哪些还在拖着没回，空着的那几行就是还没办完的活。',
      },
      {
        title: '带年份和出处的公开费用表',
        body: '把不同国家同类型的公开数字摆一块看，好判断手里的报价是不是离谱。',
      },
    ],
    beforeHeading: '开始填之前，顺嘴提三句',
    before: [
      {
        title: '照着书面报价填，别凭印象',
        body: '对着机构发来的正式报价单一行行敲，别把电话或微信里随口报的“大概全包价”填进去。',
      },
      {
        title: '先记对方原话，再看你的理解差多远',
        body: '先把机构原文抄下来。很多后期加价，就是卡在对方写的话和你以为的意思根本不是一回事。',
      },
      {
        title: '谁回的、哪天回的，顺手记下来',
        body: '没写人名和日期的承诺，过半年根本对不上账，尽量用文字或邮件留个底。',
      },
    ],
    guidesHeading: '这几个工具对应的三篇指南',
    guidesIntro: '如果还没摸清来龙去脉，建议先把下面这三篇扫一遍。',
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
    diffHeading: 'What the gap between the two totals means',
    diffBody:
      'A cheaper total doesn’t mean a cheaper program until both quotes cover the same things. Check what’s included, what’s excluded, when payments hit, and what comes back on a refund, then compare again.',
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
    diffHeading: '两份总价差出来的这部分，先别当成省下的钱',
    diffBody:
      '在两份报价包含的范围对上号之前，总价便宜不代表真的省钱。先核对各自包什么、不包什么、分几笔付、退费怎么算，再回头比总数。',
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
    h1: 'Put your agency quotes on the same nine lines',
    purpose:
      'Type the numbers from your quote into nine fixed buckets so you can see what that total actually covers and what it skipped.',
    intro:
      'When two agency quotes are $30,000 apart, it’s rarely because one agency is magically cheaper. Usually one of them just left big items off the page. Start with whatever quote you have.',
    howToHeading: 'How to fill this out',
    howTo: [
      'Work off the PDF in front of you line by line, not the headline package number.',
      'A blank line means the quote never mentioned it, not that it’s free.',
      'Add a second quote whenever you get one; removing it later won’t wipe the first.',
      'Download the finished table and send it back to the agency. Every blank line is a question they still owe you.',
    ],
    limitsHeading: 'What this table won’t tell you',
    limits: [
      'It won’t tell you if a price is fair. That depends on the country, the market, and what’s actually behind each line.',
      'It doesn’t read the contract for you. "Included" can mean completely different things at two firms, which is why you take the downloaded sheet back to them.',
      'It only tracks what’s written down. A rough number someone mentioned on a call doesn’t belong in here until they put it in writing.',
    ],
    outsideHeading: 'Costs that usually sit outside these nine lines anyway',
    outsideIntro:
      'Even a quote with all nine lines filled out isn’t your full budget. These three groups are the ones most packages leave for you to pay separately.',
    outsideItems: [
      'Medical scope that follows the treatment: a second transfer, donor eggs or sperm, pharmacy and monitoring, a repeated screening, prenatal care, delivery and neonatal care are often billed as they occur or by another provider.',
      'Legal and administrative work: independent counsel for the carrier, court and filing costs, escrow administration, registration, translation and apostille each have their own payee.',
      'Travel and reimbursable expenses: trips, length of stay, the carrier\'s reimbursable expenses and the receipts behind them sit outside a program fee, and in some countries a court must authorise anything beyond those expenses.',
    ],
    outsideLink: 'Read the twelve costs that sit outside a quote',
    bandHeading: 'Comparing numbers gets you halfway, not all the way',
    bandBody:
      'If you’re not sure what normally belongs in a budget or what usually gets left out, read the cost guide next.',
    bandCostGuide: 'Cost guide',
    bandQuestions: 'Questions to ask before signing',
  },
  zh: {
    title: '机构报价对比',
    titleTag: '机构报价对比：并列查看九项成本',
    description:
      '将一份或两份代孕报价对应于同一组九项成本：各自包含与不含哪些项目，以及总额之差为何尚不构成成本差异。',
    h1: '把机构报价单拆进同一张 9 项表里看',
    purpose: '把手头一两份报价单里的数字填进 9 个固定项目，看看总价到底包了什么，又把哪些大头省掉了。',
    intro:
      '两家机构报价差出好几万，很少是因为哪家真的更便宜，多半是一家把钱算进去了，另一家干脆没写。先从你手里已有的那份开始填。',
    howToHeading: '怎么填最管用',
    howTo: [
      '对着书面报价单一条条填，别直接抄机构喊出来的“全包总价”。',
      '某一行空着，意思是这份报价根本没提它，可不是说这项不要钱。',
      '拿到第二份报价再加进来对比；后面把第二份删掉也不会影响第一份。',
      '填完下载下来直接发给机构，还空着的那几行，就是对方得给你补书面说明的地方。',
    ],
    limitsHeading: '这张表帮不了你的地方',
    limits: [
      '它判不了这价格值不值，贵还是便宜得看所在国家和背后具体包了什么服务。',
      '它没法替你审合同。同样写着“包含”，两家机构的边界可能差很远，所以才要把表导出来追问。',
      '表里只认白纸黑字。电话里对方随口说的数，没写进正式文件之前别填进去。',
    ],
    outsideHeading: '就算这九项都填满了，外面通常还有这三块花销',
    outsideIntro: '一份报价哪怕在它自己的框架里算得很全，离你的真实总预算还是差一截。下面这三块最容易被打包价甩在外面。',
    outsideItems: [
      '跟着治疗走出来的医疗费：第二次移植、供卵或供精、药费和监测、重做筛查、产检、分娩和新生儿护理，很多都是发生一次算一次，或者由另一家医院单开账单。',
      '法律和行政杂费：代孕者的独立律师费、法院立案费、资金托管费、出生登记、翻译和海牙认证，每一项收钱的人都不一样。',
      '出行和报销类开支：来回机票、出生后在当地待的几周、代孕者凭票据报销的杂费，通常都不在项目费里；有些国家超出报销范围的钱还得法院批。',
    ],
    outsideLink: '看报价单之外最常冒出来的 12 项花销',
    bandHeading: '把报价单拆干净只是第一步',
    bandBody: '要是还拿不准一整套预算通常长什么样、哪些容易漏，可以接着翻费用指南。',
    bandCostGuide: '费用指南',
    bandQuestions: '签约前先问清这些问题',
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
    h1: 'Every surrogacy cost figure we could actually verify',
    purpose: 'Pick a cost bucket and see every published number we’ve found for it, with the year and source still attached.',
    lede: 'A country page only highlights one headline number. Here they are all in one place, grouped by what the money actually pays for.',
    note: 'Every figure was published by a named source, in the currency that source wrote it in, for the year the row states.',
    groupsHeading: 'Split by what the money goes toward',
    groupsIntro:
      'Numbers inside the same bucket still come from different countries, years, and currencies. Compare them for scale, don’t add them up, and don’t look for an average here because we won’t fake one.',
    destinationHead: 'Destination',
    sourceChecked: 'Source checked {date}',
    singleSource: 'Only one source has published a figure for this line.',
    noFigure: 'No source has published a figure for this line.',
    emptyHeading: 'Countries with no published numbers yet',
    emptyBody:
      'None of our current sources publishes a cost number for these places. Their pages tell you what the law lets you pay, while the actual prices only show up in individual quotes.',
    closing: {
      heading: 'How to actually use these numbers',
      body: 'Treat a published number as a sanity check, not your budget. Put it next to the matching line in your agency quote; if they are miles apart, ask why.',
      links: ['How to read a surrogacy cost', 'Why no average exists', 'Compare two quotes'],
    },
  },
  zh: {
    title: '已公布的费用数据',
    titleTag: '费用数据：按条目与来源查看',
    description: '按费用条目分组的代孕费用数据：整体方案、医疗环节、支付给代孕者的款项，每一数字均标明公布来源与对应年份。',
    h1: '能查到出处的各国代孕费用，都在这张表里',
    purpose: '按具体花钱的项目，把各国公开过的数字和年份、出处摆在一起查。',
    lede: '国家页面通常只挑了一个最有代表性的数，这里把所有查到出处的公开数字按项目归好类，全都列出来了。',
    note: '每个数字都带着公布机构、原币种和对应年份，不混算，也不瞎折算汇率。',
    groupsHeading: '按花钱的项目分开看',
    groupsIntro: '就算在同一个项目下面，各国的年份和币种也不一样。拿来感受量级可以，但别硬加，这里也不会给你算一个并不存在的“平均价”。',
    destinationHead: '目的地',
    sourceChecked: '核查于 {date}',
    singleSource: '目前只有一个公开来源给过这一项的数字。',
    noFigure: '这一项目前还没找到公开数据。',
    emptyHeading: '还没查到公开费用数字的国家',
    emptyBody: '下面这几个国家目前的公开来源里都没有具体价格。对应页面只写了法律允许付什么，真要看数得看具体机构给的报价单。',
    closing: {
      heading: '这些公开数字拿来干什么用',
      body: '它们不是你的最终预算，只是帮你校个准。把这里同类的数字跟你手里的报价单放一块儿看，差得太离谱的地方，直接拿去问对方。',
      links: ['代孕预算怎么看', '为什么没有所谓的均价', '对比两份报价'],
    },
  },
};



