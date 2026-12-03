import type { Lang } from '@/i18n/config';
import { localizedPath } from '@/i18n/paths';

/**
 * Every tool the site offers, in one place.
 *
 * The homepage, the tools index and the content related-links all read this, so a
 * tool cannot be advertised in one place and missing in another. `live: false` means
 * the page does not exist yet: the entry stays visible and unlinked.
 *
 * The wording is per language because a Chinese guide's sidebar has to name the same tool in
 * Chinese, and the URL differs by prefix. `live` stays a single flag: the English and Chinese
 * tool pages open together, since a switch that lands on a missing page is the failure this
 * file exists to prevent.
 */
export type ToolText = {
  name: string;
  /** The job the tool does, in the user's terms rather than a feature list. */
  summary: string;
  /** One line for the sidebar slot on content pages, where a summary is too long. */
  linkNote: string;
  points: string[];
};

export type Tool = {
  id: string;
  live: boolean;
  en: ToolText;
  zh: ToolText;
};

export const toolPath = (tool: Tool) => `/tools/${tool.id}`;

export const toolHref = (tool: Tool, lang: Lang) => localizedPath(lang, toolPath(tool));

/*
 * One card per tool: the summary says what the tool does with material the reader already holds,
 * and the three points say three things the summary does not. That division is the whole discipline
 * here. When the points paraphrase the summary, a reader scanning five cards reads one sentence
 * five times, and the privacy line in particular used to be printed on every card as well as in the
 * note above them - a page that keeps insisting nothing is collected starts to sound like a page
 * that knows it should not be trusted.
 */
export const TOOLS: Tool[] = [
  {
    id: 'agency-quote-comparison',
    live: true,
    en: {
      name: 'Agency quote comparison',
      summary:
        'Enter the amounts from the quote you hold against nine fixed cost lines, and see what that total is actually made of, and which lines the quote never mentioned. Add the second quote when it arrives.',
      linkNote: 'Put one or two quotes on the same nine costs, in your browser.',
      points: [
        'Nine lines are printed for you, from the agency fee through to a contingency reserve',
        'A line you leave blank stays out of the total, so an incomplete quote cannot look complete',
        'Download as a document, or send the summary to an advisor for a free hidden-cost review',
      ],
    },
    zh: {
      name: '机构报价对比',
      summary:
        '把手里的机构报价按 9 项标准费用逐项填入，一眼看清总价包含什么、漏了哪些容易后期加钱的项目；拿到第二份报价时也能直接并排对比。',
      linkNote: '在浏览器内按 9 项标准拆解并对比 1 到 2 份机构报价。',
      points: [
        '预先列出从机构方案费到应急备用金的 9 项核心费用',
        '未填写的条目不会计入总价，一眼识别漏报项',
        '可下载表格留存，也可一键提交给独立顾问免费查漏',
      ],
    },
  },
  {
    id: 'destination-comparison',
    live: true,
    en: {
      name: 'Destination comparison',
      summary:
        'Put two or three candidates on the same fields: legal basis, who may commission, payment, parentage at birth, published costs. Each column is a destination read against the same questions as the others.',
      linkNote: 'Put a shortlist side by side, record against record.',
      points: [
        'Each column repeats a published record rather than a fresh summary',
        'Where a record has no position, the column stays open instead of borrowing one from elsewhere',
        'Download the board, or send your shortlist to an advisor for a free plan review',
      ],
    },
    zh: {
      name: '目的地对比',
      summary:
        '把 2 到 3 个候选国家放在同一张表里横向对比：法律基础、哪些家庭可申请、付款规则、出生亲权以及已公布的费用参考。',
      linkNote: '把候选国家并排对比，逐项核对法律与费用差异。',
      points: [
        '每一列直接同步已核查的国家档案，拒绝模糊概括',
        '资料尚未明确的部分如实留白，不胡乱拼凑数字',
        '支持下载对比表，或一键把候选名单发给顾问免费评估',
      ],
    },
  },
  {
    id: 'cost-figures',
    live: true,
    en: {
      name: 'Published cost figures',
      summary:
        'Each figure sits under the cost line it covers, not under a country, so a whole-program number is read against whole-program numbers.',
      linkNote: 'Every figure a source has published, in one table, with its citation.',
      points: [
        'Five lines: the whole program, then medical, legal, recruiting, and what goes to the carrier',
        'Each row states the year and the currency the figure was published in',
        'No averaging and no conversion into a single currency',
      ],
    },
    zh: {
      name: '已公布的费用数据',
      summary:
        '按费用项目（而非按国家）汇总所有可核查的公开费用数据，方便把同类项放在一起横向对照，识别不合理的报价区间。',
      linkNote: '按费用类别汇总各国已公布的费用数据与出处。',
      points: [
        '分为整体方案、医疗、法律、招募及代孕者补偿 5 大类',
        '每条数据均标明发布年份、原币种及原始出处',
        '不计算失真的均价，也不做随意汇率折算',
      ],
    },
  },
  {
    id: 'destination-research-checklist',
    live: true,
    en: {
      name: 'Destination research checklist',
      summary:
        'The questions that settle a destination: eligibility, parentage, nationality, medical scope, money, attendance, disputes. They go to a local professional, and the answers come back into the file you keep.',
      linkNote: 'Thirty-three questions in seven groups, as a document.',
      points: [
        'Seven groups, thirty-three questions, ending with what happens when two professionals disagree',
        'Downloaded as a document with an empty box before every question',
        'Who answered, and on what date, goes beside that box',
      ],
    },
    zh: {
      name: '目的地研究清单',
      summary: '确定目标国家前必须弄清的 33 个问题，涵盖资格、亲权、国籍、医疗、资金、出行停留与争议处理，方便发给当地律师逐条确认。',
      linkNote: '7 大类共 33 项核心问题，可下载为核对清单。',
      points: [
        '覆盖从准入资格到专业意见分歧处理的 7 大关键维度',
        '支持下载为带勾选框的文档，方便记录每项核实进度',
        '专门留出记录回复人与日期的位置，方便后续复核',
      ],
    },
  },
  {
    id: 'agency-question-checklist',
    live: true,
    en: {
      name: 'Agency question checklist',
      summary:
        'Thirty-one questions to put to an agency in writing before you sign, from what the fee actually buys through to what happens when a cycle fails.',
      linkNote: 'Thirty-one questions to send before you sign.',
      points: [
        'Seven groups, each standing on one decision: fee, money, the surrogate, medical, legal, failure, evidence',
        'Paste the document into an email so each answer arrives under its own question',
        'Keep the replies: an answer without a name and a date cannot be checked later',
      ],
    },
    zh: {
      name: '机构提问清单',
      summary: '签约前建议以书面形式发给机构的 31 个避坑问题，从费用明细、资金托管到周期失败后的退款与重配条款全覆盖。',
      linkNote: '签约前书面发给机构的 31 个避坑问题。',
      points: [
        '按费用、资金托管、代孕者、医疗、法律、失败处理和举证分为 7 组',
        '可直接粘贴进邮件或微信发送，要求对方逐条书面回复',
        '方便留存带日期和回复人的书面记录，避免口头承诺扯皮',
      ],
    },
  },
];

