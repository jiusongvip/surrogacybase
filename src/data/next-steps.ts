/*
 * The one place a page asks the reader to start a conversation, and the tool that belongs beside
 * the page they were just reading.
 *
 * The wording is kept here rather than repeated in each layout because the same band appears on
 * every guide, article and destination record: a CTA that says something different on each page
 * would read like a different site. The primary action opens the same single enquiry dialog the
 * header and homepage use; nothing is posted until the reader sends it.
 */
import type { Lang } from '@/i18n/config';

export type NextStepCopy = {
  eyebrow: string;
  heading: string;
  body: string;
  primary: string;
  /** The secondary link on a destination record, where the next question is usually money. */
  costGuide: string;
  /** The secondary link on the tools index, pointing readers to destination records. */
  destinations: string;
};

export const NEXT_STEP: Record<Lang, NextStepCopy> = {
  en: {
    eyebrow: 'Free 1-on-1 chat',
    heading: 'Hit a wall on eligibility, costs, or a quote?',
    body:
      'Leave your messaging handle and whatever you’re stuck on. Someone who knows these rules replies on WhatsApp or WeChat in 1 to 2 working days, text or voice. Nothing goes to a clinic or agency unless you ask.',
    primary: 'Ask in a free chat',
    costGuide: 'Check costs & quotes',
    destinations: 'Compare countries',
  },
  zh: {
    eyebrow: '免费 1 对 1 聊一次',
    heading: '国家拿不准，或者报价单和亲权里有地方看着不对劲？',
    body:
      '把联系方式和卡住你的问题留下来就行。一般 1 到 2 个工作日内，直接加微信或 WhatsApp 回复你，发文字打语音都可以。不经过你同意，绝不转给任何诊所或机构。',
    primary: '约一次免费聊天',
    costGuide: '看费用和报价',
    destinations: '并排对比国家',
  },
};

/**
 * The tool each content category hands off to. A guide about agencies ends at the agency
 * checklist; a guide about cost ends at the quote comparison. The link label names the action
 * rather than the tool, so the reader knows what will happen when they open it.
 */
export const CONTENT_NEXT: Record<Lang, Record<string, { href: string; label: string }>> = {
  en: {
    cost: { href: '/tools/agency-quote-comparison', label: 'Compare two quotes' },
    destinations: { href: '/tools/destination-comparison', label: 'Compare a shortlist' },
    agencies: { href: '/tools/agency-question-checklist', label: 'Open the agency checklist' },
    process: { href: '/tools/destination-research-checklist', label: 'Open the research checklist' },
    preparation: { href: '/tools/destination-research-checklist', label: 'Open the research checklist' },
  },
  zh: {
    cost: { href: '/tools/agency-quote-comparison', label: '对比两份报价' },
    destinations: { href: '/tools/destination-comparison', label: '并列对比候选目的地' },
    agencies: { href: '/tools/agency-question-checklist', label: '打开机构提问清单' },
    process: { href: '/tools/destination-research-checklist', label: '打开目的地研究清单' },
    preparation: { href: '/tools/destination-research-checklist', label: '打开目的地研究清单' },
  },
};
