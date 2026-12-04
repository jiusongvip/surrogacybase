/*
 * The words the destination comparison prints, in both languages.
 *
 * The board itself is assembled from published jurisdiction records, so nothing here states a
 * legal position. What is written here is only the frame: what the columns are called, what the
 * board does not do, and how the downloaded file describes itself.
 *
 * The six dimensions are the six questions a destination record already answers. They are listed
 * in the order a reader works through them, and the component renders one dimension at a time so
 * that three long records can be read side by side without turning the page into a wall of text.
 */
import type { Lang } from '@/i18n/config';

export type CompareDimension = 'basis' | 'eligibility' | 'payment' | 'parentage' | 'costs' | 'record';

export type DestinationComparePage = {
  title: string;
  titleTag: string;
  description: string;
  h1: string;
  /** A plain first line under the H1: what the reader actually does on this page. */
  purpose: string;
  lede: string;
  note: string;
  pickerHeading: string;
  pickerIntro: string;
  /** {n} is the number of selected destinations. */
  selected: string;
  clear: string;
  empty: string;
  chooseDimension: string;
  /** Under the dimension buttons: why the board shows one part at a time. */
  dimensionHint: string;
  dimensions: Record<CompareDimension, string>;
  noCost: string;
  sourceLabel: string;
  /** {n} is the number of verified positions in the record. */
  factCount: string;
  /** {n} is the number of questions the record's sources did not settle. */
  openCount: string;
  openLink: string;
  recordLink: string;
  insufficient: string;
  /** {date} is the date the record's sources were last checked. */
  checked: string;
  limitsHeading: string;
  limits: [string, string, string];
  download: string;
  downloadNote: string;
  reviewCta: string;
  reviewListJoin: string;
  reviewPrefillTemplate: string;
  reviewEmptyPrefill: string;
  exportTitle: string;
  /** {date} is the day the file was assembled. */
  exportSaved: string;
  exportNote: string;
  exportFooter: string;
  exportFilename: string;
  closingHeading: string;
  closingBody: string;
  checklist: string;
  legalGuide: string;
  enquiry: string;
};

export const DESTINATION_COMPARE_PAGE: Record<Lang, DestinationComparePage> = {
  en: {
    title: 'Destination comparison',
    titleTag: 'Compare Surrogacy Destinations',
    description:
      'Put destination records side by side: legal basis, who may commission, parentage at birth, published cost figures and the date each record was last checked.',
    h1: 'Put your shortlisted countries next to each other',
    purpose:
      'Pick the two or three countries you’re still weighing, line up their rules on the exact same questions, and download what survives.',
    lede: 'Each column pulls straight from our sourced country record in the same order: legal basis, who qualifies, payment rules, parentage at birth, public cost numbers, and whatever the record still leaves open.',
    note: 'Nothing here is scored or ranked. Two countries sitting next to each other just means both are worth checking, not that they work the same way.',
    pickerHeading: 'Pick the countries you’re weighing',
    pickerIntro: 'Tick a country to open its column; untick the ones you’ve already crossed off.',
    selected: '{n} selected',
    clear: 'Clear the shortlist',
    empty: 'Choose at least one destination to see the comparison.',
    chooseDimension: 'Show one part of every selected record',
    dimensionHint: 'A record runs long: reading one part across all three columns is what makes a difference visible.',
    dimensions: {
      basis: 'Legal basis',
      eligibility: 'Who may commission',
      payment: 'Payment',
      parentage: 'Parentage at birth',
      costs: 'Published costs',
      record: 'The record',
    },
    noCost: 'No cost figure is published in this record.',
    sourceLabel: 'Source',
    factCount: '{n} verified positions',
    openCount: '{n} questions still needing local advice',
    openLink: 'Read those questions',
    recordLink: 'Open the full record',
    insufficient: 'Not fully verified',
    checked: 'Positions checked {date}',
    limitsHeading: 'What this board can’t settle for you',
    limits: [
      'It won’t tell you for sure that you qualify. Only a lawyer licensed in that country, looking at your actual situation, can sign off on that.',
      'It doesn’t guess to fill blanks. When our sources don’t state a rule, the column stays open.',
      'It only compares countries, not the clinics or agencies operating inside them. That’s a separate check.',
    ],
    download: 'Download this comparison',
    downloadNote:
      'Download the table to keep, or send your shortlisted countries to an independent advisor for a free plan review. Nothing leaves your browser until you submit.',
    reviewCta: 'Get a free plan review for this shortlist',
    reviewListJoin: ', ',
    reviewPrefillTemplate:
      'I am comparing these destinations: {countries}. I would like a free review of which route fits my situation and budget.',
    reviewEmptyPrefill:
      'I am comparing surrogacy destinations and would like a free review of which countries fit my situation and budget.',
    exportTitle: 'SurrogacyBase destination comparison',
    exportSaved: 'Assembled on {date}',
    exportNote:
      'Each section repeats a published destination record. Open the record for the source behind each position and the date it was checked.',
    exportFooter: 'From SurrogacyBase. The board shows a few columns; the record behind each one holds the rest.',
    exportFilename: 'surrogacy-destination-comparison.md',
    closingHeading: 'Use this to cut the list down, not to pick a winner',
    closingBody:
      'Cross a country off the moment one row rules your family out. Whatever is left on the screen is worth taking to a local lawyer, question by question.',
    checklist: 'Open the destination research checklist',
    legalGuide: 'The four legal questions to settle first',
    enquiry: 'Get a free plan review',
  },
  zh: {
    title: '目的地对比',
    titleTag: '目的地对比：法律、亲权与费用',
    description:
      '把各国代孕规则并排对比：法律基础、哪些家庭可申请、出生亲权认定、已公布的费用数据，以及每份记录的核查日期。',
    h1: '把犹豫中的几个国家摆一块儿看',
    purpose: '勾出两三个还在纠结的国家，把它们的法律和费用放在同一张表里对齐看，填完可以下载，或者直接发给我们帮你把把关。',
    lede: '每一列都直接拉取核查过的国家档案，按同样顺序排开：法律依据、谁能申请、怎么付钱、出生亲权、能查到的公开费用，以及还没定论的问题。',
    note: '这里不给国家打分，也不排“最佳榜单”。摆在一起只是方便你把明显不适合的先划掉。',
    pickerHeading: '勾上你在考虑的国家',
    pickerIntro: '点一个国家就会多出一列，已经排除的再点一下取消就行。',
    selected: '已选 {n} 个',
    clear: '清空选择',
    empty: '请至少勾选一个国家来查看对比。',
    chooseDimension: '切换查看不同对比维度',
    dimensionHint: '各国资料较长，一次切换一个维度横向阅读，更容易看出关键差别。',
    dimensions: {
      basis: '法律基础',
      eligibility: '哪些家庭可申请',
      payment: '付款规则',
      parentage: '出生亲权认定',
      costs: '已公布的费用数据',
      record: '档案概览',
    },
    noCost: '该记录暂未收录公开费用数据。',
    sourceLabel: '来源',
    factCount: '{n} 项已核实的立场',
    openCount: '{n} 个问题仍需当地律师确认',
    openLink: '查看待确认问题',
    recordLink: '查看完整国家档案',
    insufficient: '尚未核实完整',
    checked: '核查于 {date}',
    limitsHeading: '这张对比表替你做不了的事',
    limits: [
      '它不能代替当地律师拍板你一定符合资格，具体还得结合你的婚姻、国籍和病史来核实。',
      '资料里没写明白的地方会直接留空，我们不猜，也不拿别处的规矩凑数。',
      '表里只比国家层面的规则和公开数，具体哪家诊所、哪家机构靠谱得单独查。',
    ],
    download: '下载对比表',
    downloadNote: '您可以下载这份对比表留存，或直接把勾选的候选国家带入表单，请独立顾问免费帮您评估可行方案。未提交前不会上传任何数据。',
    reviewCta: '按这份候选名单免费评估方案',
    reviewListJoin: '、',
    reviewPrefillTemplate: '我正在对比以下候选目的地：{countries}。希望能免费评估哪一个国家更适合我的情况与预算。',
    reviewEmptyPrefill: '我正在挑选代孕目的地国家，希望能免费评估哪些国家适合我的家庭情况与预算。',
    exportTitle: 'SurrogacyBase 目的地对比',
    exportSaved: '整理于 {date}',
    exportNote: '每一节均同步自本站已发布的目的地档案，各条立场的原始出处与核查日期可在对应档案页查看。',
    exportFooter: '出自 SurrogacyBase。表中仅列出核心维度，完整来源请见各国档案页。',
    exportFilename: 'surrogacy-destination-comparison-zh.md',
    closingHeading: '比完以后，先做减法',
    closingBody: '只要看到哪一行明显卡住了你的资格或亲权需求，直接把那个国家划掉。最后剩下来的那两个，才值得花精力去问当地律师或找人复核。',
    checklist: '打开目的地研究清单',
    legalGuide: '最先需要确认的四个法律问题',
    enquiry: '免费评估方案',
  },
};

/** The order the dimension buttons appear in. */
export const COMPARE_DIMENSIONS: CompareDimension[] = [
  'basis',
  'eligibility',
  'payment',
  'parentage',
  'costs',
  'record',
];
