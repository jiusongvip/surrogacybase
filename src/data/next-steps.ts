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
    eyebrow: 'Free independent review',
    heading: 'Want an advisor to review your plan or quote?',
    body:
      'Tell us your family situation, target countries, or share an agency quote you want checked for hidden costs. An independent advisor replies within 1 to 2 working days, and nothing is shared with any clinic or agency without your permission.',
    primary: 'Get a free plan review',
    costGuide: 'Read the cost guide',
    destinations: 'Compare destinations',
  },
  zh: {
    eyebrow: '免费独立把关',
    heading: '不确定怎么选，或手里已有机构报价单？',
    body:
      '告诉我们您正在考虑的国家、预算，或把机构报价单发来免费查隐形坑。独立顾问会在 1 至 2 个工作日内逐项回复，未经您明确同意绝不转给任何诊所或机构。',
    primary: '免费评估方案',
    costGuide: '阅读费用指南',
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
