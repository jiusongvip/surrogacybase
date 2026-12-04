import type { Lang } from '@/i18n/config';

/*
 * The enquiry form's wording, in both languages.
 *
 * Only the structure is borrowed from the consultation forms in this category: a mobile number,
 * one messaging account to reach the reader on, then a name and a question if they want to add
 * them. Both contact fields are required and the two extras are not. That layout is a convention
 * readers already know, so following it costs nothing.
 *
 * The sentences are this site's own, and deliberately not the ones those forms use. Their copy
 * sells a service — "an advisor answers all your concerns", "fill it in with confidence" — and
 * this site publishes information rather than advice and answers enquiries from an advisor who
 * writes it. Repeating their lines would promise something the rest of the site spends its words
 * refusing to promise.
 *
 * The form posts to /api/enquiry. When delivery is not configured or fails, it does not claim the
 * message was sent: it composes the enquiry in the browser and offers the reader a mail app, the
 * clipboard or a downloaded file. The lines the script needs at runtime are serialized into the
 * DOM, so both languages share one bundle.
 *
 * Two lines were dropped rather than reworded. The optional marker no longer repeats on the two
 * labels under the rule that already says "the following are optional", and the consent line stops
 * at the consent: it used to hang a clause about what the details are used for off a semicolon, and
 * that clause was already printed under the contact fields.
 */

export type ConsultChannel = { value: string; label: string; hint: string };
export type ConsultIntentValue = 'plan_review' | 'quote_audit' | 'general';
export type ConsultIntentOption = { value: ConsultIntentValue; label: string };

export type ConsultChrome = {
  intentLabel: string;
  intentHint: string;
  intents: ConsultIntentOption[];
  prefillNotice: string;
  clearPrefill: string;
  phoneLabel: string;
  dialLabel: string;
  /** The code the picker shows before it knows anything about the reader. */
  defaultDial: string;
  dialSearch: string;
  phonePlaceholder: string;
  channelLabel: string;
  channelHint: string;
  /** The accessible name of the account field, which carries no visible label of its own. */
  handleLabel: string;
  channelNotice: string;
  channels: ConsultChannel[];
  optionalHeading: string;
  /** The way out for a reader who uses none of the five apps, printed under the send button. */
  mailNoteBefore: string;
  mailNoteAfter: string;
  nameLabel: string;
  namePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  required: string;
  consentBefore: string;
  consentLink: string;
  consentAfter: string;
  submit: string;
  submitting: string;
  /** Said under the button while the request is in flight, so a slow send is not read as a dead one. */
  sendingNote: string;
  previewHeading: string;
  copy: string;
  download: string;
  sendMail: string;
  successHeading: string;
  successBody: string;
  /** Labels for the read-back of what was sent, so a wrong number can be spotted on the spot. */
  recapPhone: string;
  recapChannel: string;
  recapName: string;
  editDetails: string;
  sendAnother: string;
  lineIntent: string;
  lineName: string;
  linePhone: string;
  lineChannel: string;
  lineHandle: string;
  lineMessage: string;
  lineSource: string;
  lineFooter: string;
  exportHeading: string;
  filename: string;
  subjectFallback: string;
  invalidStatus: string;
  needPhone: string;
  badPhone: string;
  needChannel: string;
  needHandle: string;
  needConsent: string;
  fallbackStatus: string;
  copied: string;
  clipboardBlocked: string;
  downloaded: string;
};

export const CONSULT_CHROME: Record<Lang, ConsultChrome> = {
  en: {
    intentLabel: 'What would you like help with?',
    intentHint: '(optional)',
    intents: [
      { value: 'plan_review', label: 'Evaluate destinations and budget' },
      { value: 'quote_audit', label: 'Review an agency quote' },
      { value: 'general', label: 'Legal or process question' },
    ],
    prefillNotice: 'Your comparison summary has been added below. Feel free to edit it or add notes before sending.',
    clearPrefill: 'Clear summary',
    phoneLabel: 'Mobile number',
    dialLabel: 'Country code',
    defaultDial: '+1',
    dialSearch: 'Search a country or region',
    phonePlaceholder: 'Your mobile number',
    channelLabel: 'How to reach you',
    channelHint: '(choose one)',
    handleLabel: 'Your account or number on the app you chose',
    channelNotice: 'Used only to reply to your request. Never shared with a clinic or agency without your permission.',
    channels: [
      { value: 'whatsapp', label: 'WhatsApp', hint: 'WhatsApp number with country code' },
      { value: 'telegram', label: 'Telegram', hint: 'Telegram username, starting with @' },
      { value: 'line', label: 'LINE', hint: 'LINE ID, lowercase letters' },
      { value: 'messenger', label: 'Messenger', hint: 'Messenger name or profile link' },
      { value: 'wechat', label: 'WeChat', hint: 'WeChat ID, not your nickname' },
    ],
    optionalHeading: 'Optional details, if you want a more specific reply',
    mailNoteBefore: 'Prefer email instead? Write to',
    mailNoteAfter: '.',
    nameLabel: 'Your name',
    namePlaceholder: 'What should we call you?',
    messageLabel: 'Your situation or quote details',
    messagePlaceholder:
      'For example: the countries or budget you are considering, your family setup, or key items from an agency quote you want checked',
    required: '*',
    consentBefore: 'I have read the ',
    consentLink: 'privacy policy',
    consentAfter: '.',
    submit: 'Send your case. We’ll rule out countries.',
    submitting: 'Sending',
    sendingNote: 'Sending. This usually takes a few seconds, so keep this page open until the reply appears.',
    previewHeading: 'Your message',
    copy: 'Copy it',
    download: 'Download as a file',
    sendMail: 'Open in my mail app',
    successHeading: 'Got it, we’ll reply soon',
    successBody:
      'Someone who knows these rules will message you within 1 to 2 working days on the app you picked, text or voice. Nothing goes to any clinic or agency unless you ask.',
    recapPhone: 'Mobile',
    recapChannel: 'Reach on',
    recapName: 'Name',
    editDetails: 'Edit details',
    sendAnother: 'Send another request',
    lineIntent: 'Focus: {value}',
    lineName: 'Name: {value}',
    linePhone: 'Mobile: {value}',
    lineChannel: 'Reach me on: {value}',
    lineHandle: 'Account: {value}',
    lineMessage: 'Details: {value}',
    lineSource: 'Sent from: {value}',
    lineFooter:
      'Sent from SurrogacyBase. No identity documents, medical records or payment details are included.',
    exportHeading: 'SurrogacyBase free review request',
    filename: 'surrogacybase-enquiry.md',
    subjectFallback: 'SurrogacyBase free review request',
    invalidStatus: 'Please check the highlighted fields.',
    needPhone: 'Please add a mobile number so the advisor can reach you.',
    badPhone: 'Please check the mobile number and country code.',
    needChannel: 'Please choose one messaging app.',
    needHandle: 'Please add your account or number for the app you chose.',
    needConsent: 'Please confirm that we may use these details to reply.',
    fallbackStatus:
      'Automatic delivery could not be confirmed, so this request was not marked as sent. Your message is ready below: open it in your mail app, copy it, or download it.',
    copied: 'Copied to your clipboard.',
    clipboardBlocked:
      'Your browser blocked clipboard access. Select the text above and copy it, or download the file.',
    downloaded: 'Downloaded as {file}.',
  },
  zh: {
    intentLabel: '您最需要哪类帮助',
    intentHint: '（选填）',
    intents: [
      { value: 'plan_review', label: '选国家与预算答疑' },
      { value: 'quote_audit', label: '机构报价疑问答疑' },
      { value: 'general', label: '法律、亲权或流程答疑' },
    ],
    prefillNotice: '已自动带入您刚才的对比摘要，您可以直接修改或补充说明后再提交。',
    clearPrefill: '清空自动填入',
    phoneLabel: '手机号',
    dialLabel: '国家/地区代码',
    defaultDial: '+86',
    dialSearch: '搜索国家或地区',
    phonePlaceholder: '您的手机号码',
    channelLabel: '联系方式',
    channelHint: '（请选择一种）',
    handleLabel: '您所选应用中的账号或号码',
    channelNotice: '仅用于回复您的评估需求，未经您明确同意绝不转给任何诊所或机构。',
    channels: [
      { value: 'wechat', label: '微信', hint: '请填写微信号，而非昵称' },
      { value: 'whatsapp', label: 'WhatsApp', hint: '您的 WhatsApp 号码，含国家代码' },
      { value: 'line', label: 'LINE', hint: '您的 LINE ID，小写字母' },
      { value: 'telegram', label: 'Telegram', hint: '您的 Telegram 用户名，以 @ 开头' },
      { value: 'messenger', label: 'Messenger', hint: 'Messenger 上的名字或主页链接' },
    ],
    optionalHeading: '以下选填（写得越具体，回复越有针对性）',
    mailNoteBefore: '如果不方便留微信或手机号，也可以直接发邮件到',
    mailNoteAfter: '。',
    nameLabel: '怎么称呼您',
    namePlaceholder: '回复时希望使用的称呼（可用姓氏或昵称）',
    messageLabel: '您的情况或报价疑问',
    messagePlaceholder: '例如：您的家庭情况、大概预算、正在对比的国家，或把机构报价单的关键条目贴在这里',
    required: '*',
    consentBefore: '我已阅读并同意',
    consentLink: '隐私政策',
    consentAfter: '。',
    submit: '把情况发顾问，先看哪国走不通',
    submitting: '正在提交',
    sendingNote: '正在提交，通常要几秒钟，先别关掉这一页，等回复出现再走。',
    previewHeading: '提交内容预览',
    copy: '复制内容',
    download: '下载为文件',
    sendMail: '在邮件应用中打开',
    successHeading: '收到了，很快联系你',
    successBody: '熟悉各国规则和报价结构的人会在 1 到 2 个工作日内通过你留下的联系方式找你，文字或语音聊都行。不经过你同意，不会转给任何第三方机构。',
    recapPhone: '手机',
    recapChannel: '联系方式',
    recapName: '称呼',
    editDetails: '改一下信息',
    sendAnother: '再提交一个问题',
    lineIntent: '咨询意向：{value}',
    lineName: '称呼：{value}',
    linePhone: '手机：{value}',
    lineChannel: '联系方式：{value}',
    lineHandle: '账号：{value}',
    lineMessage: '具体情况：{value}',
    lineSource: '来自页面：{value}',
    lineFooter: '本信息由 SurrogacyBase 发出，不含身份证件、病历或付款信息。',
    exportHeading: 'SurrogacyBase 免费方案评估与报价审核',
    filename: 'surrogacybase-enquiry-zh.md',
    subjectFallback: 'SurrogacyBase 免费评估请求',
    invalidStatus: '请先完善已标红的必填项。',
    needPhone: '请填写手机号码，方便顾问与您联系。',
    badPhone: '请检查手机号码和国家/地区区号是否正确。',
    needChannel: '请选择一种方便联系您的通讯方式。',
    needHandle: '请填写该通讯方式的账号或号码。',
    needConsent: '请勾选同意隐私政策后再提交。',
    fallbackStatus:
      '系统未能确认自动送达，因此暂未标记为已提交。下方已为您整理好完整内容，您可以直接用邮件发送、复制或下载保存。',
    copied: '已复制到剪贴板。',
    clipboardBlocked: '浏览器限制了剪贴板权限，请手动选中上方内容复制，或点击下载文件。',
    downloaded: '已下载为 {file}。',
  },
};
