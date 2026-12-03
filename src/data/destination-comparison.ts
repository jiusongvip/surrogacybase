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
    h1: 'Compare destination records side by side',
    purpose:
      'What you do here: pick the two or three places you are still choosing between, read their records against the same questions, and download what remains.',
    lede: 'Every column is one published record, read in the same order for every destination: legal basis, who may commission, payment, parentage at birth, the cost figures a source printed, and the questions the record did not settle.',
    note: 'Nothing here is scored or ordered. Two columns side by side means two places worth asking about, not two places that work the same way.',
    pickerHeading: 'Choose the destinations',
    pickerIntro: 'Tick a place to give it a column; untick the ones you have already ruled out.',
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
    limitsHeading: 'What this comparison does not do',
    limits: [
      'It does not decide whether you qualify. That answer belongs to a lawyer qualified in that jurisdiction, on your facts.',
      'It does not fill a gap: where a record publishes no position, the column says so.',
      'It says nothing about the clinics and agencies inside each place, which is a separate check.',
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
    closingHeading: 'A comparison is a shortlist, not a decision',
    closingBody:
      'Remove a place as soon as a row shows it cannot answer the question you brought. What is left on the board is worth taking to a professional in that jurisdiction, question by question.',
    checklist: 'Open the destination research checklist',
    legalGuide: 'The four legal questions to settle first',
    enquiry: 'Get a free plan review',
  },
  zh: {
    title: '目的地对比',
    titleTag: '目的地对比：法律、亲权与费用',
    description:
      '把各国代孕规则并排对比：法律基础、哪些家庭可申请、出生亲权认定、已公布的费用数据，以及每份记录的核查日期。',
    h1: '并排比较目的地记录',
    purpose: '这里能帮你做的事：勾选 2 到 3 个犹豫中的国家，横向对比法律和费用差异，完成后可下载，或直接发给顾问免费评估。',
    lede: '每一列都直接同步已核查的国家档案，按同一顺序对比：法律基础、委托资格、付款安排、出生时的亲权、已公布的费用数据，以及尚未明确的问题。',
    note: '本站不做商业打分或排名。把几个国家并排放在一起，是为了帮您快速筛掉不符合自身条件的选项。',
    pickerHeading: '选择要对比的国家',
    pickerIntro: '勾选想对比的国家即可展开对应列，已排除的取消勾选即可。',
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
    limitsHeading: '本对比工具的边界',
    limits: [
      '工具不替代律师资格判断，最终是否符合申请条件仍需结合您的具体情况确认。',
      '资料尚未明确的部分会如实留白，不猜测也不拼凑信息。',
      '本表只对比国家层面的法律与公开费用，具体诊所和机构需另行核查。',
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
    closingHeading: '对比帮您缩小范围，评估帮您避开风险',
    closingBody: '一旦发现某个国家不符合您的资格或亲权需求，就可以果断排除。剩下的 1 到 2 个候选国家，可以进一步做方案评估或向当地律师核实。',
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
