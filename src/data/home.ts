/*
 * The homepage shell, in both languages: metadata, problem-led hero with quick 1-on-1 Q&A form,
 * three-step decision path, country atlas, foundational reference, and bottom CTA band.
 *
 * All bilingual pairs stay on one line with single quotes and clean typography.
 */
import type { Lang } from '@/i18n/config';
import type { Bilingual } from '@/i18n/ui';
import type { IconName } from '@/lib/icons';

export const HOME_META: Record<Lang, { titleTag: string; description: string }> = {
  en: {
    titleTag: 'Surrogacy Laws, Costs & Quote Check',
    description:
      'Compare surrogacy laws and published costs across countries, audit agency quotes for hidden fees, and get free 1-on-1 Q&A with every fact cited.',
  },
  zh: {
    titleTag: '代孕选国家、查费用与避坑指南',
    description:
      '核对各国代孕法律准入与公开费用，拆解机构报价单隐形加价，并提供免费 1 对 1 微信或 WhatsApp 答疑，每条规则均附来源与核查日期。',
  },
};

export const HOME_HERO: Record<Lang, {
  eyebrow: string;
  h1: string;
  lead: string;
  stats: string[];
  tableLink: string;
  formTitle: string;
}> = {
  en: {
    eyebrow: 'Legal surrogacy worldwide · Nine countries, sourced',
    h1: 'Legal surrogacy for families worldwide.',
    lead: 'One advisor stays with you from choosing a country to bringing your child home. Married, single and same-sex families can all send their case first.',
    stats: ['9 countries', 'Every rule cited', '1-on-1 advisor reply'],
    tableLink: 'See the nine-country table',
    formTitle: 'Send your case, an advisor replies',
  },
  zh: {
    eyebrow: '全球合法代孕 · 九国法律与公开费用',
    h1: '为全球家庭提供合法代孕',
    lead: '一位顾问从选国家陪到孩子回国，已婚、单身、同性家庭都可以先提交情况。',
    stats: ['九个国家', '每条附法条原文', '顾问 1 对 1 回复'],
    tableLink: '先看九国对比表',
    formTitle: '提交你的情况，顾问回你',
  },
};

export type DecisionStep = {
  step: string;
  icon: IconName;
  title: string;
  body: string;
  actionLabel: string;
  href: string;
  isEnquiry?: boolean;
  intent?: 'plan_review' | 'quote_audit' | 'general';
};

export const HOME_DECISION_PATH: Record<Lang, {
  heading: string;
  steps: [DecisionStep, DecisionStep, DecisionStep];
}> = {
  en: {
    heading: 'Before you wire a deposit, do these three things in order',
    steps: [
      {
        step: '01',
        icon: 'world',
        title: 'Rule out the wrong countries first',
        body: 'Put two or three countries next to each other on who qualifies, how parentage works at birth, and what numbers are actually public. Half the shortlist usually drops off right here.',
        actionLabel: 'Compare countries',
        href: '/tools/destination-comparison',
      },
      {
        step: '02',
        icon: 'receipt',
        title: 'Take the quote apart line by line',
        body: 'Drop an agency quote into nine fixed cost lines. Most surprise charges aren’t hidden in fine print, they were just left off the sheet altogether.',
        actionLabel: 'Open costs & quote tools',
        href: '/costs',
      },
      {
        step: '03',
        icon: 'clock',
        title: 'Talk through the parts that feel off',
        body: 'Still stuck on eligibility, parentage, or a weird clause in a contract? Leave your WhatsApp or WeChat. We reply directly, no fee and no sales follow-up.',
        actionLabel: 'Ask in a free chat',
        href: '/#assessment',
        isEnquiry: true,
        intent: 'plan_review',
      },
    ],
  },
  zh: {
    heading: '真要掏钱签字之前，按这个顺序做三件事',
    steps: [
      {
        step: '01',
        icon: 'world',
        title: '先把不能去的国家划掉',
        body: '把两三个备选国家摆一起看：谁能办、法律依据是什么、生下来算谁的孩子、公开费用是多少。通常看到这一步，名单就先少一半。',
        actionLabel: '并排对比国家',
        href: '/tools/destination-comparison',
      },
      {
        step: '02',
        icon: 'receipt',
        title: '把报价单拆开看漏了什么',
        body: '对照各国公开的费用区间，把机构给你的报价填进 9 个固定项目里。后期扯皮的加价，多半不是字小看不清，是报价单压根没写。',
        actionLabel: '进入费用与报价专区',
        href: '/costs',
      },
      {
        step: '03',
        icon: 'clock',
        title: '卡在具体地方，直接找人问',
        body: '资格拿不准，或者合同里有哪句看着别扭，留个微信或 WhatsApp 就行。我们按你的实际情况直接回复，不收费，也不催着签单。',
        actionLabel: '约一次免费聊天',
        href: '/#assessment',
        isEnquiry: true,
        intent: 'plan_review',
      },
    ],
  },
};

export const HOME_COUNTRIES: Record<Lang, {
  heading: string;
  intro: string;
  cta: string;
  compareCta: string;
  noCost: string;
  notes: Record<string, string>;
}> = {
  en: {
    heading: 'Where surrogacy is allowed, and what the rules actually say',
    intro:
      'Every record below comes from statutes, court rulings, or regulator pages, not agency brochures. Click any country to see who qualifies, how parentage works, and where each number came from.',
    cta: 'View all destinations & eligibility matrix',
    compareCta: 'Compare side by side',
    noCost: 'No published figure',
    notes: {
      us: 'Each state sets its own rules',
      ca: 'Federal law settles reimbursement, not eligibility',
      gb: 'Couples and singles, with a genetic link',
      co: 'Settled case by case in the courts',
      gr: 'Court approval, and permanent residence in Greece',
      ua: 'Married couples only; foreign parents accepted',
      ge: 'A man and a woman, married or cohabiting',
      kz: 'Closed to international intended parents',
      kg: 'Defined in law, but operating rules were not fully verified',
    },
  },
  zh: {
    heading: '各国规则和公开费用，直接按国家看',
    intro: '代孕规矩按国家定，美国还得拆到各个州。点进任意国家就能看谁能办、亲权怎么走、能查到哪些公开费用，还有每一条的原始出处。',
    cta: '查看全部目的地与准入矩阵',
    compareCta: '并排对比国家',
    noCost: '暂无公开费用',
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

export const HOME_BAND: Record<Lang, {
  heading: string;
  para: string;
  cta: string;
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'Still stuck on something specific? Send it over',
    para: 'Tell us your family setup, the countries you’re weighing, or the line in a quote that doesn’t sit right. Someone who knows these rules replies on WhatsApp or WeChat in a day or two.',
    cta: 'Start a free 1-on-1 chat',
    link: { label: 'How the free Q&A and referral fees work', href: '/about#funding' },
  },
  zh: {
    heading: '看完手里还有拿不准的地方？直接发过来问',
    para: '把你的家庭情况、在纠结的国家，或者报价单里看着不对劲的地方发过来就行。一般 1 到 2 个工作日内，直接加微信或 WhatsApp 回复你。',
    cta: '约一次免费 1 对 1 聊',
    link: { label: '看清楚我们怎么赚钱、怎么保密', href: '/about#funding' },
  },
};

export const HOME_BAND_TRUST: { icon: IconName; label: Bilingual; body: Bilingual }[] = [
  {
    icon: 'lock',
    label: { en: 'No sharing without consent', zh: '不经过你同意绝不转介' },
    body: { en: 'Your contact stays with us and never goes to a clinic or agency unless you ask us to introduce you.', zh: '你的联系方式只用来回复你，除非你主动开口要我们对接，否则不会给任何诊所或机构。' },
  },
  {
    icon: 'check',
    label: { en: 'Free text or voice chat', zh: '免费聊，文字语音都行' },
    body: { en: 'Ask about eligibility, quote gaps, parentage, or process. No fee, and nobody is going to chase you to sign.', zh: '选国家、看报价、问亲权和流程都直接答，不收钱，也不绑定签约。' },
  },
  {
    icon: 'clock',
    label: { en: 'Usually back to you in 1 to 2 working days', zh: '一般 1 到 2 个工作日内回复' },
    body: { en: 'An advisor who actually reads the local rules replies on whichever app you picked.', zh: '熟悉各国规则和报价结构的人，直接通过你选的方式回复你。' },
  },
];

export const HOME_BASICS: Record<Lang, {
  heading: string;
  panels: {
    meaning: string;
    peopleMechanics: string;
    costTrap: string;
  };
}> = {
  en: {
    heading: 'Just starting out? The basics, the process, and where plans go sideways',
    panels: {
      meaning: 'What surrogacy actually covers, and the two types people mix up',
      peopleMechanics: 'Who is in the room, and the five separate arrangements you’re signing up for',
      costTrap: 'Where the money goes, and four ways a "legal" plan still breaks',
    },
  },
  zh: {
    heading: '如果刚接触这行，先把基本概念、流程和常见坑摸一遍',
    panels: {
      meaning: '妊娠代孕和传统代孕差在哪，还有几个绕不开的词',
      peopleMechanics: '一件事牵扯到的六方人，以及实际上要分开办的五件事',
      costTrap: '钱到底花在五个什么地方，还有四类看着合法却容易翻车的安排',
    },
  },
};
