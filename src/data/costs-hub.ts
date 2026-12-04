import type { Lang } from '@/i18n/config';

export type CostsHubCopy = {
  title: string;
  titleTag: string;
  description: string;
  breadcrumb: string;
  h1: string;
  lede: string;
  primaryCta: string;
  secondaryCta: string;
  toolsHeading: string;
  quoteCard: {
    title: string;
    body: string;
    cta: string;
  };
  figuresCard: {
    title: string;
    body: string;
    cta: string;
  };
  benchmarksHeading: string;
  benchmarksAllLink: string;
  colCountry: string;
  colFigure: string;
  colYear: string;
  colSource: string;
  silentNote: string;
  guidesHeading: string;
  allGuidesLink: string;
};

export const COSTS_HUB: Record<Lang, CostsHubCopy> = {
  en: {
    title: 'Costs & Quotes',
    titleTag: 'Surrogacy Costs & Agency Quote Check',
    description:
      'Compare published surrogacy cost figures across countries, break down agency quotes onto 9 fixed cost lines to spot missing fees, and read cited cost guides.',
    breadcrumb: 'Costs & Quotes',
    h1: 'What surrogacy really costs, and what quotes usually leave off',
    lede: 'Break an agency quote down line by line, check what public sources actually report, or message us if a sheet looks thin.',
    primaryCta: 'Break down a quote',
    secondaryCta: 'Ask in a free chat',
    toolsHeading: 'Tools for checking the numbers',
    quoteCard: {
      title: 'Compare agency quotes on the same 9 lines',
      body: 'Type one or two quotes into nine fixed categories. Insurance, legal fees, or a contingency reserve are easy to miss until they’re sitting blank in front of you.',
      cta: 'Open the quote tool',
    },
    figuresCard: {
      title: 'Public cost figures, grouped by what they actually cover',
      body: 'Every published number we found from a named source, sorted by whole program, medical, legal, recruiting, and carrier pay so you aren’t mixing apples with oranges.',
      cta: 'See the full cost table',
    },
    benchmarksHeading: 'Published whole-program numbers so far',
    benchmarksAllLink: 'See all cost categories',
    colCountry: 'Destination',
    colFigure: 'Published figure',
    colYear: 'Data year',
    colSource: 'Published by',
    silentNote: 'Countries where our current sources haven’t published a figure:',
    guidesHeading: 'Guides on costs, escrow, and refund promises',
    allGuidesLink: 'Browse all guides',
  },
  zh: {
    title: '费用与报价',
    titleTag: '代孕费用与机构报价查漏工具',
    description:
      '查看各国已公布的代孕费用数据，使用 9 项标准机构报价对比工具排查漏报与隐形加价，并阅读附完整出处的费用避坑指南。',
    breadcrumb: '费用与报价',
    h1: '代孕到底花多少钱，机构报价单又常漏掉哪些',
    lede: '手头有报价单的话，直接填进 9 项对比表里拆开看，顺便对照各国能查到出处的公开数字。要是哪条写得模棱两可，微信或 WhatsApp 找我们免费看一眼也行。',
    primaryCta: '拆开看报价单',
    secondaryCta: '约一次免费聊天',
    toolsHeading: '查数字用这两个工具',
    quoteCard: {
      title: '把机构报价填进同一张 9 项表里比',
      body: '把一两份报价单按 9 个固定项目填进去，总价包了什么、漏了哪些后期容易加钱的项目，留白的地方一眼就看出来了。',
      cta: '打开报价对比工具',
    },
    figuresCard: {
      title: '各国公开过的费用数字，按项目分开摆',
      body: '按整体方案、医疗、法律、招募和代孕者补偿 5 大块整理各国公开数据，方便把同类项放一起比，免得混着看。',
      cta: '看完整公开费用表',
    },
    benchmarksHeading: '目前查到的各国整体方案公开数',
    benchmarksAllLink: '按费用类别看全部数据',
    colCountry: '国家或地区',
    colFigure: '公开费用参考',
    colYear: '数据年份',
    colSource: '公布来源',
    silentNote: '下面这些国家目前的公开来源里还没给过具体费用数：',
    guidesHeading: '聊费用、托管账户和退款保证的几篇指南',
    allGuidesLink: '看全部指南',
  },
};
