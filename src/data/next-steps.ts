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
    eyebrow: 'Your own situation',
    heading: 'Have a consultant work through it with you',
    body:
      'Tell us about your situation. A consultant on the editorial team replies within 1 to 2 working days, and nothing you send goes to a clinic or agency.',
    primary: 'Talk to an advisor',
    costGuide: 'Read the cost guide',
    destinations: 'Compare destinations',
  },
  zh: {
    eyebrow: '您的具体情况',
    heading: '由顾问为您逐项梳理',
    body:
      '请说明您的具体情况。编辑团队顾问将于 1 至 2 个工作日内答复，您发送的内容不会转达至诊所或机构。',
    primary: '找顾问聊聊',
    costGuide: '阅读费用指南',
    destinations: '对比目的地记录',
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
