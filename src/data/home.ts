/*
 * The homepage shell, in both languages: metadata, hero, the country band and the enquiry band.
 *
 * The sections that answer "what surrogacy means", "how it works", "the process", "the cost" and
 * "the surrogacy trap" live in src/data/home-guide.ts and src/data/home-evidence.ts. They were
 * split out because they are long, and because each claim in them has to sit beside the source
 * that supports it, which is easier to keep honest in a file of its own.
 *
 * Three rules still hold for everything here.
 *
 *   - Anything a reader sees lives in this file, including alt text. A description of a
 *     photograph is content, and a Chinese page with an English caption is half translated.
 *   - A card links to a page that exists. The country cards are the published jurisdiction
 *     records, so a card cannot appear for a country nobody has sourced.
 *   - A promise about an answer, a turnaround or a person is only made where the owner has
 *     actually committed to it. The enquiry band is the one place the site speaks for the
 *     service rather than for the research.
 *
 * Strings that sit against other markup carry their own separators. English needs a space
 * before a link; the Chinese full-width colon and 、 take none.
 */
import type { Lang } from '@/i18n/config';
import type { Bilingual } from '@/i18n/ui';
import type { IconName } from '@/lib/icons';

export const HOME_META: Record<Lang, { titleTag: string; description: string }> = {
  en: {
    titleTag: 'What Is Surrogacy? Meaning, Process & Cost',
    description:
      'What surrogacy means, how it works, the nine-stage process, what it costs and the traps to avoid, explained country by country with every figure sourced.',
  },
  zh: {
    titleTag: '代孕全解析：含义、流程、费用与各国规定',
    description:
      '代孕的含义与两种形式，涉及哪些人、各自负责什么，九个阶段，费用包含什么，以及付款前需要弄清的问题。每个数字与法律立场都附来源。',
  },
};

export const HOME_HERO: Record<Lang, {
  /** The brand line above the eyebrow. Names the site before the reader is asked anything. */
  brand: string;
  /**
   * The line above the heading, in the eyebrow style. It carries three verifiable anchors rather
   * than a description of the reader: who compiled this, how many records it holds, and when the
   * material was last opened. The count and the date arrive as the {n} and {date} tokens filled in
   * by Home.astro from the collection and the source list, so this line cannot drift from either.
   */
  kicker: string;
  h1: string;
  /**
   * One sentence on what the page lets a reader compare, short enough to stay in four lines
   * under a two-line heading. It names the kinds of question the records answer without listing
   * them in full — the four questions are the opening of the explanatory run below, and printing
   * them here as well said the same thing twice. "Cited" carries the promise that used to need
   * a second sentence.
   */
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  /**
   * The hero photograph is the only content image on the page, so it carries a description rather
   * than an empty alt. It says what is in the picture and stops: the picture illustrates the
   * moment of looking ahead, and inventing a claim about it would be the page asserting something
   * it cannot source.
   */
  imageAlt: string;
}> = {
  en: {
    brand: 'SURROGACYBASE · GLOBAL SURROGACY INFORMATION',
    kicker: 'Independently compiled · {n} countries and regions · checked {date}',
    h1: 'What Is Surrogacy? Meaning, Process, Cost and Laws Explained',
    lead: 'Each record answers what the law allows, what it costs, and who becomes the legal parent, with every answer cited.',
    ctaPrimary: 'Get a free plan review',
    ctaSecondary: 'Compare destinations',
    imageAlt:
      'A woman in a white dress at a terrace balustrade at sunset, looking out over a calm bay with a moored yacht and a wooded headland',
  },
  zh: {
    brand: 'SURROGACYBASE · 全球代孕信息',
    kicker: '独立整理 · {n} 个国家与地区 · 资料核对至 {date}',
    h1: '代孕是什么？含义、流程、费用与各国规定',
    lead: '每条记录回答法律允许什么、费用如何构成、出生后谁是法律父母，并逐条注明依据。',
    ctaPrimary: '免费评估方案',
    ctaSecondary: '对比各国规则',
    imageAlt: '日落时分，一位身穿白裙的女士倚在露台栏杆前，望向平静的海湾、停泊的游艇与远处的山峦',
  },
};

export type DecisionStep = {
  step: string;
  title: string;
  body: string;
  actionLabel: string;
  href: string;
  isEnquiry?: boolean;
  intent?: 'plan_review' | 'quote_audit' | 'general';
};

export const HOME_DECISION_PATH: Record<Lang, {
  eyebrow: string;
  heading: string;
  intro: string;
  steps: [DecisionStep, DecisionStep, DecisionStep];
}> = {
  en: {
    eyebrow: 'Where to start',
    heading: 'Three steps before you sign or transfer money',
    intro: 'Use the site in order: narrow your legal options first, check what a quote actually covers, then ask an independent advisor to review your shortlist or quote.',
    steps: [
      {
        step: '01',
        title: 'Compare destinations',
        body: 'Put 2 or 3 countries side by side on eligibility, legal basis, parentage at birth, and published cost figures.',
        actionLabel: 'Compare destinations',
        href: '/tools/destination-comparison',
      },
      {
        step: '02',
        title: 'Audit an agency quote',
        body: 'Map any agency quote onto 9 fixed cost lines so omitted insurance, legal, medical, or reserve fees stand out immediately.',
        actionLabel: 'Open quote comparison',
        href: '/tools/agency-quote-comparison',
      },
      {
        step: '03',
        title: 'Get an independent review',
        body: 'Share your shortlist or quote summary. An advisor reviews your options free of charge and introduces vetted partners only if you ask.',
        actionLabel: 'Request a free review',
        href: '/#assessment',
        isEnquiry: true,
        intent: 'plan_review',
      },
    ],
  },
  zh: {
    eyebrow: '从哪里开始',
    heading: '签约付款前，按这三步理清方案',
    intro: '先按法律筛出能去的国家，再拆清报价单里的隐形费用，最后请独立顾问免费把关。',
    steps: [
      {
        step: '01',
        title: '先选对国家',
        body: '把 2 到 3 个候选国家并排对比：法律基础、哪些家庭可申请、出生亲权认定与公开费用参考。',
        actionLabel: '并排对比国家',
        href: '/tools/destination-comparison',
      },
      {
        step: '02',
        title: '再算清真账',
        body: '把机构报价单按 9 项标准费用拆开核对，提前找出漏报的保险、律师、医疗与应急备用金。',
        actionLabel: '打开报价对比工具',
        href: '/tools/agency-quote-comparison',
      },
      {
        step: '03',
        title: '请独立顾问把关',
        body: '提交您的国家意向或报价单摘要，免费获取方案评估与避坑建议；仅在您主动要求时对接合作方。',
        actionLabel: '免费评估 / 审报价',
        href: '/#assessment',
        isEnquiry: true,
        intent: 'plan_review',
      },
    ],
  },
};

export const HOME_COUNTRIES: Record<Lang, {
  /** A sentence-case label above the heading. It says "this is the archive", which is the one
   * thing a page of general explainers cannot say for itself. */
  label: string;
  /** The count no longer sits in the heading. A reader arriving here is choosing where to look
   * first, and "8 countries" answers a question nobody asked; the number is still printed on the
   * destinations index, where it describes the size of the archive rather than this section. */
  heading: string;
  /** One sentence under the heading. It has to stop a reader from reading eight cards as eight
   * interchangeable options, which is the mistake the row of flags invites on its own. */
  intro: string;
  cta: string;
  /**
   * One line per record on who can actually use the route, compressed from that record's own
   * eligibility field. It replaces "N facts · M open questions", which counted the edit instead of
   * answering the reader: how many sentences were sourced and how many are still loose is our
   * housekeeping, and printing it on every card said eight times over what the research had not
   * settled. A reader comparing countries wants one thing: is this open to someone like me. The
   * record page keeps the full eligibility statement; this is its headline, not a substitute for it.
   * A code with no entry here prints no line, so a new record cannot inherit a wrong one.
   */
  notes: Record<string, string>;
}> = {
  en: {
    label: 'The records',
    heading: 'Surrogacy information by country and region',
    intro:
      'Surrogacy law is national, and in the United States it is written state by state. It settles more than whether the arrangement is allowed: who may apply, what may be paid, and whose names go on the birth record. Each record lists the documents it was written from.',
    cta: 'View all destinations',
    notes: {
      us: 'Each state sets its own rules',
      ca: 'Federal law settles reimbursement, not eligibility',
      gb: 'Couples and singles, with a genetic link',
      co: 'Settled case by case in the courts',
      gr: 'Court approval, and permanent residence in Greece',
      ua: 'Married couples only; foreign parents accepted',
      ge: 'A man and a woman, married or cohabiting',
      kz: 'Closed to international intended parents',
      kg: 'Defined in law, but the operating rules were not fully verified',
    },
  },
  zh: {
    label: '逐国记录',
    heading: '不同国家和地区的代孕信息',
    intro: '代孕规则以国家为单位确定，美国则由各州分别立法。它规定的不只是是否允许，还有谁可以申请、可以支付什么、出生记录上写谁的名字。每条记录均列出所依据的文件。',
    cta: '查看所有目的地',
    notes: {
      us: '各州分别规定',
      ca: '联邦仅规定报销，不涉及资格',
      gb: '伴侣或个人均可；须存在基因联系',
      co: '由法院逐案认定',
      gr: '需法院许可，且需希腊永居',
      ua: '仅限已婚夫妇；接受外国父母',
      ge: '一男一女，已婚或同居',
      kz: '已对国际委托父母关闭',
      kg: '法律有定义，但操作规则未能完整核实',
    },
  },
};

/* The band's copy follows the register this category's sites use: a short noun heading, one sentence
 * saying what the reader gets and who gives it, then the terms, each a short noun label followed by
 * one sentence that states the commitment and stops. It reads as a terms sheet, not a conversation.
 *
 * Every term is a commitment the site already keeps. The enquiry lands in our own inbox — the
 * Feishu / WeCom workspace the owner reads and answers it in — and stops there, which is what lets
 * "never shared with third parties" stand as a statement of fact rather than a slogan. */
export const HOME_BAND: Record<Lang, {
  heading: string;
  para: string;
  /** Where the reader's words go, for a reader who wants to know before typing. */
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'Free plan review and quote check',
    para: 'Not sure which country fits your family and budget, or holding an agency quote you want checked for missing fees? Share your situation below. An independent advisor replies in 1 to 2 working days with clear next steps, and only introduces vetted clinics or agencies if you ask.',
    link: { label: 'How we use your details and how we are funded', href: '/about#funding' },
  },
  zh: {
    heading: '免费方案评估与报价审核',
    para: '不确定哪个国家适合自己的家庭情况与预算，或者手里已经拿到机构报价单想查隐形坑？把您的情况写在右侧，独立顾问会在 1 至 2 个工作日内免费逐项梳理。未经您同意绝不转介，需要对接合作机构时也绝不加价。',
    link: { label: '了解商业披露与信息使用说明', href: '/about#funding' },
  },
};

export const HOME_BAND_TRUST: { icon: IconName; label: Bilingual; body: Bilingual }[] = [
  {
    icon: 'lock',
    label: { en: 'No sharing without consent', zh: '未经同意绝不转介' },
    body: {
      en: 'Your details stay with our advisor and are never sent to any clinic or agency unless you ask for an introduction.',
      zh: '您的联系方式仅用于答复您，除非您主动要求，否则绝不转给任何诊所或机构。',
    },
  },
  {
    icon: 'check',
    label: { en: 'Free review, no markup', zh: '免费初筛与审报价' },
    body: {
      en: 'Initial destination and quote reviews cost nothing and carry no obligation to sign with anyone.',
      zh: '初步方案评估与报价查漏完全免费，不构成任何签约义务。',
    },
  },
  {
    icon: 'clock',
    label: { en: 'Reply in 1 to 2 working days', zh: '1 至 2 个工作日内回复' },
    body: {
      en: 'An independent advisor familiar with cross-border rules and quote structures writes back directly.',
      zh: '由熟悉各国法律与报价结构的独立顾问本人逐项回复。',
    },
  },
];
