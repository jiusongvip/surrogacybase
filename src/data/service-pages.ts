/*
 * The page that describes what SurrogacyBase is and what it will do for you, in both languages.
 *
 * These are the pages a reader trusts before they trust anything else on the site, so the wording
 * has to survive being read next to the source code: every "we do not" here corresponds to a
 * mechanism that is actually absent. The Chinese halves repeat nothing from the English ones and
 * drop nothing, because a mirror that quietly omits a limitation is worse than no mirror.
 *
 * Hrefs stay out of both dictionaries. They are written once in the component and localized from
 * the URL, so a Chinese page cannot inherit an English address by accident.
 */
import { SITE } from '@/const';
import type { Lang } from '@/i18n/config';

export type AboutPage = {
  title: string;
  titleTag: string;
  description: string;
  /** {name} is the site name, which is the same in both languages. */
  h1: string;
  tagline: string;
  body: [string, string];
  whoHeading: string;
  whoBody: string;
  fundingHeading: string;
  fundingBody: [string, string];
  fundingLink: string;
  reviewHeading: string;
  reviewBody: string;
  reviewerReviewed: string;
  casesHeading: string;
  casesBody: string;
  caseConsent: string;
  correctionsHeading: string;
  correctionsBody: string;
};

export const ABOUT_PAGE: Record<Lang, AboutPage> = {
  en: {
    title: 'About',
    titleTag: 'About the site and how its claims are checked',
    description:
      'Who writes and reviews SurrogacyBase, how we check claims, how our free plan reviews and partner referrals work, and how to send a correction.',
    h1: 'About {name}',
    tagline: SITE.tagline,
    body: [
      'Most of what a search returns on a surrogacy question is written by a party selling the service. An information source and a sales source should not be the same voice. So one rule decides what appears here: a claim earns its place by naming where it came from.',
      "What we publish is limited by what we can verify. When the only available account of a rule comes from a provider's own marketing, the page says so, or the page does not exist yet. The full version of that standard is written on the editorial policy page.",
    ],
    whoHeading: 'Who is behind it',
    whoBody:
      "These pages are written and maintained by the {team}, and the clinical review named in the byline is done by the {board}. Neither is a registered entity: no company name and no place of registration is claimed behind them, and none is published here.",
    fundingHeading: 'How we help and how we are funded',
    fundingBody: [
      'All guides, country records, comparison tools, and initial plan or agency-quote reviews on this site are free. You can use the tools and ask an advisor to review your shortlist or spot missing costs in a quote without paying us or committing to any provider.',
      'Only if you choose to ask for an introduction to a vetted partner clinic or agency do we share your details with your permission. In that case we may receive a referral fee from the partner, which never increases your quote and never buys placement or edits in our research.',
    ],
    fundingLink: 'Read our full editorial and commercial disclosure',
    reviewHeading: 'Clinical review',
    reviewBody:
      "Reviewing a page means checking each clinical claim against the source cited beside it and the limits that source states. The board carries that review, and it is not a sign-off on any reader's own situation. What is listed below is the credit list as it actually stands today: the board named collectively, with a link to its own review process. An individually named reviewer appears only after a completed review cycle and their agreement to be credited, with a link to that person's own public credential.",
    reviewerReviewed: 'Editorial policy last revised {date}.',
    casesHeading: 'Reader cases',
    casesBody:
      'A reader case is published only with written consent, after names and identifying details have been removed. Several readers are never combined into one story, and each published case links to the pages it draws on so the reasoning can be checked.',
    caseConsent: 'Consent recorded {date}.',
    correctionsHeading: 'Corrections',
    correctionsBody:
      'If a source on a page no longer supports the claim beside it, that is a defect worth writing down: the page address, the sentence, and what the source says instead. The fix is either to correct the claim or to take it off the page while the check is pending. Send it to {email}; the same address takes a question about the site itself, or about anything held about you.',
  },
  zh: {
    title: '关于我们',
    titleTag: '关于本站：核查标准与商业披露',
    description:
      '了解 SurrogacyBase 的内容核查标准、免费方案评估与报价审核如何运作、我们的商业模式披露，以及如何提交更正。',
    h1: '关于 {name}',
    tagline: SITE.taglineZh,
    body: [
      '搜索代孕相关问题时，大多数结果都来自出售这项服务的商业机构。信息参考与商业推销不应当混为一谈，因此本站只有一条基本原则：每一条事实性结论都必须标明出处和核查日期。',
      '我们只发布能够核实的内容。如果某项规定目前只能从服务方的宣传材料中看到，页面会如实注明，或者暂不发布。完整的核查规则请参阅编辑方针。',
    ],
    whoHeading: '背后是谁',
    whoBody:
      '本站内容由 {team} 编写与维护，临床相关表述由 {board} 审阅。出于隐私与独立运作考量，本站不以特定注册公司名义对外背书，也未公开注册实体或办公地址。',
    fundingHeading: '我们如何提供帮助与商业披露',
    fundingBody: [
      '本站所有公开指南、各国法律记录、对比工具，以及初步的方案评估和机构报价单审核均免费提供。您可以先核对国家规则或拆解报价单，再请独立顾问免费把关，过程中不向您收费，也不需要您做出任何签约承诺。',
      '未经您的明确同意，我们绝不会把您的联系方式转给任何诊所或机构。只有当您在评估后主动希望我们匹配并对接合规的合作诊所或机构时，我们才会在您授权的范围内进行转介，并可能向合作方收取转介费。这一安排不会增加您的机构报价，任何机构也不能付费购买排名或修改本站的研究结论。',
    ],
    fundingLink: '查看完整的编辑方针与商业披露',
    reviewHeading: '临床审阅',
    reviewBody:
      '这里的审阅，是指将每一条临床相关表述与旁侧引用的原始文献逐一核对，并标明来源本身的适用范围。这项工作由委员会集体承担，并不构成对任何个人医疗方案的背书。下方为当前的完整审阅署名；具名个人审阅人仅在完成审阅并同意公开资历链接后才会列出。',
    reviewerReviewed: '编辑方针最近修订于 {date}。',
    casesHeading: '读者案例',
    casesBody:
      '读者案例只有在取得本人书面同意，并移除姓名及一切可识别身份的细节后才会发布。我们绝不拼接虚构故事，每个公开案例都会附上所依据的资料链接，方便您自行核对。',
    caseConsent: '同意记录于 {date}。',
    correctionsHeading: '内容更正与联系',
    correctionsBody:
      '如果您发现页面上的某个来源已不再支持对应结论，欢迎把页面地址、对应句子以及来源的最新表述发给我们。我们会第一时间修正，或在复核期间暂时撤下该表述。请致信 {email}；关于本站运作或删除您所留咨询信息的请求，也请发至同一邮箱。',
  },
};
