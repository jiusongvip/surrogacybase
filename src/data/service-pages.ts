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
    title: 'How We Help & About',
    titleTag: 'How We Help, Standards and Disclosure',
    description:
      'How SurrogacyBase helps intended parents compare destinations, inspect agency quotes, and book free 1-on-1 Q&A, plus our verification standards and commercial disclosure.',
    h1: 'What {name} actually does, and how we make money',
    tagline: SITE.tagline,
    body: [
      'Most surrogacy pages you find on Google were written by someone trying to sell you a package. Information and sales shouldn’t sound like the same person, so every legal rule and cost number here carries its original source and the date someone checked it.',
      'You can use the country records, comparison boards, and 9-line quote sheet completely on your own. If you hit a snag on eligibility, a weird clause in a quote, or parentage rules, you can also message us on WhatsApp or WeChat for a free 1-on-1 chat.',
    ],
    whoHeading: 'Who actually writes this',
    whoBody:
      "These pages are written and maintained by the {team}, and the clinical review named in the byline is done by the {board}. Neither is a registered entity: no company name and no place of registration is claimed behind them, and none is published here.",
    fundingHeading: 'Why the 1-on-1 chat is free, and when we get paid',
    fundingBody: [
      'All guides, country records, comparison tools, and 1-on-1 text or voice Q&A sessions via WhatsApp or WeChat are free. You can ask about country eligibility, agency quote gaps, parentage steps, and process risks without paying us or committing to any provider.',
      'Only if you explicitly ask for an introduction to a vetted partner clinic or agency do we share your details with your permission. In that case we may receive a referral fee from the partner, which never increases your quote and never buys placement or edits in our research.',
    ],
    fundingLink: 'Read our full editorial and commercial disclosure',
    reviewHeading: 'What clinical review covers here',
    reviewBody:
      "Reviewing a page means checking each clinical claim against the source cited beside it and the limits that source states. The board carries that review, and it is not a sign-off on any reader's own situation. What is listed below is the credit list as it actually stands today: the board named collectively, with a link to its own review process. An individually named reviewer appears only after a completed review cycle and their agreement to be credited, with a link to that person's own public credential.",
    reviewerReviewed: 'Editorial policy last revised {date}.',
    casesHeading: 'How we handle reader cases',
    casesBody:
      'A reader case is published only with written consent, after names and identifying details have been removed. Several readers are never combined into one story, and each published case links to the pages it draws on so the reasoning can be checked.',
    caseConsent: 'Consent recorded {date}.',
    correctionsHeading: 'Spotted something outdated or wrong?',
    correctionsBody:
      'If a source on a page no longer supports the claim beside it, that is a defect worth writing down: the page address, the sentence, and what the source says instead. The fix is either to correct the claim or to take it off the page while the check is pending. Send it to {email}; the same address takes a question about the site itself, or about anything held about you.',
  },
  zh: {
    title: '服务与关于',
    titleTag: '我们如何提供帮助：服务说明、核查标准与商业披露',
    description:
      '了解 SurrogacyBase 如何帮您选国家、拆解机构报价、预约免费 1 对 1 微信或 WhatsApp 答疑，以及我们的核查标准与商业模式披露。',
    h1: '{name} 是干什么的，以及我们怎么赚钱',
    tagline: SITE.taglineZh,
    body: [
      '在网上搜代孕，翻十页有九页都是卖套餐的机构写的。查信息跟听推销不该混在一起，所以我们定了一条死规矩：站里每一条法律规则和公开费用，都必须挂上原始出处和上次核查的日期。',
      '各国档案、并排对比表和 9 项报价拆解工具都可以自己直接用；要是看到具体国家资格、报价条款或亲权流程卡住了，也可以直接约微信或 WhatsApp 免费聊一次。',
    ],
    whoHeading: '这些页面是谁在写',
    whoBody:
      '本站内容由 {team} 编写与维护，临床相关表述由 {board} 审阅。出于隐私与独立运作考量，本站不以特定注册公司名义对外背书，也未公开注册实体或办公地址。',
    fundingHeading: '免费答疑不收钱，那我们靠什么赚钱',
    fundingBody: [
      '本站所有公开指南、各国法律记录、对比工具，以及通过微信、WhatsApp 等渠道提供的 1 对 1 文字或语音答疑均免费提供。您可以先核对国家规则或拆解报价单，再就具体卡点向独立顾问提问，过程中不向您收费，也不需要您做出任何签约承诺。',
      '未经您的明确同意，我们绝不会把您的联系方式转给任何诊所或机构。只有当您在沟通后主动希望我们匹配并对接合规的合作诊所或机构时，我们才会在您授权的范围内进行转介，并可能向合作方收取转介费。这一安排不会增加您的机构报价，任何机构也不能付费购买排名或修改本站的研究结论。',
    ],
    fundingLink: '查看完整的编辑方针与商业披露',
    reviewHeading: '临床审阅具体审什么',
    reviewBody:
      '这里的审阅，是指将每一条临床相关表述与旁侧引用的原始文献逐一核对，并标明来源本身的适用范围。这项工作由委员会集体承担，并不构成对任何个人医疗方案的背书。下方为当前的完整审阅署名；具名个人审阅人仅在完成审阅并同意公开资历链接后才会列出。',
    reviewerReviewed: '编辑方针最近修订于 {date}。',
    casesHeading: '读者案例怎么写',
    casesBody:
      '读者案例只有在取得本人书面同意，并移除姓名及一切可识别身份的细节后才会发布。我们绝不拼接虚构故事，每个公开案例都会附上所依据的资料链接，方便您自行核对。',
    caseConsent: '同意记录于 {date}。',
    correctionsHeading: '发现哪里过期了或写错了？直接告诉我们',
    correctionsBody:
      '如果您发现页面上的某个来源已不再支持对应结论，欢迎把页面地址、对应句子以及来源的最新表述发给我们。我们会第一时间修正，或在复核期间暂时撤下该表述。请致信 {email}；关于本站运作或删除您所留咨询信息的请求，也请发至同一邮箱。',
  },
};
