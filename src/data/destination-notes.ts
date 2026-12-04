/*
 * The destination notes, in both languages.
 *
 * Each one is something the verified records actually said that a reader would otherwise
 * discover after committing: what a rule names rather than describes, what moves after the
 * birth rather than at it, and who has to be in the room. They used to be the output of a ten
 * question form. The form went; the findings did not, because none of them was about the person
 * answering.
 *
 * Every piece of wording is a { en, zh } pair rather than two parallel files, so the compiler
 * asks for a Chinese half of each note and cannot be handed a shortened translation. Two things
 * are deliberately not here:
 *   - The source of each legal statement. `cite` is a pointer into src/data/jurisdictions, and
 *     the component resolves it, so a citation url, publisher and date always come from the
 *     record rather than from a translation of it.
 *   - The internal links. `href` is written without a language prefix and localized on render,
 *     so a note on /zh points at the Chinese destination record and not at the English one.
 */
import type { Lang } from '@/i18n/config';
import type { Bilingual } from '@/i18n/ui';

export type DestinationNote = {
  id: string;
  title: Bilingual;
  body: Bilingual;
  /** Says what opening the linked page does for you, rather than naming the page. */
  link: Bilingual;
  href?: string;
  /** The jurisdiction record whose published fact this note rests on. */
  cite?: { code: string; fact: number };
};

export const DESTINATION_NOTES: DestinationNote[] = [
  {
    id: 'family-structure',
    title: {
      en: 'Some laws name exact family types instead of leaving it broad',
      zh: '有些国家的条文直接点名谁能办，不管宣传册怎么说',
    },
    body: {
      en: 'Where a rule names a couple, a single parent can fall outside it however the destination is described in a brochure. One United States state in the survey we checked writes the restriction the other way and adds two more tests: its route is confined to married, heterosexual intended parents who are genetic to the child.',
      zh: '只要条文写明了“夫妻”，那不管机构宣传册吹得多宽松，单身申请人照样被拦在门外。我们核查过的美国州法调查里，就有州把口子收得更窄：只限已婚、异性恋、而且必须和孩子有基因关系的夫妻。',
    },
    link: { en: 'Read the United States record', zh: '看美国档案' },
    href: '/destinations/us',
    cite: { code: 'us', fact: 3 },
  },
  {
    id: 'two-of-you',
    title: {
      en: 'Showing up as a couple doesn’t mean both of you end up on the birth certificate',
      zh: '两个人一起办，不代表生下来俩人都在出生证上',
    },
    body: {
      en: 'Some systems name one intended parent at birth and leave the other a separate route, which may be a court application, a second registration, or nothing at all. The two questions have different answers, so ask them separately: who is a parent on the day of birth, and what does the second parent have to do after it.',
      zh: '不少地方出生当天只写一位意向父母的名字，另一位得另走一道程序：去法院申请、补做一次登记，或者干脆没路可走。这两个问题得拆开问：出生那天谁算父母，另一位之后到底要怎么办。',
    },
    link: { en: 'Parentage, step by step', zh: '看亲权是怎么一步步转过来的' },
    href: '/guides/surrogacy-legal-considerations',
  },
  {
    id: 'unmarried',
    title: {
      en: 'In legal text, "spouse" and "partner" aren’t interchangeable',
      zh: '法律条文里，“配偶”和“伴侣”压根不是一回事',
    },
    body: {
      en: 'Where a rule recognises a spouse and not a partner, it changes who has to apply after the birth and whether a second parent can be named at all. Marital status is a fact a provision can test, so it gets tested whether or not anybody mentioned it to you.',
      zh: '条文里如果只认领了证的配偶、不认未婚伴侣，出生后由谁出面办手续、另一位能不能加上名字全都会变。婚姻状态是法律一定会查的硬条件，哪怕前期没人提醒你，到了登记那步一样会卡。',
    },
    link: { en: 'Eligibility and parentage, question by question', zh: '逐条核对资格和亲权' },
    href: '/guides/surrogacy-legal-considerations',
  },
  {
    id: 'outside-the-usual-list',
    title: {
      en: 'If your passport isn’t on the usual list, check home-country recognition first',
      zh: '如果你的国籍不在常见名单里，回国认不认得最先查',
    },
    body: {
      en: 'The destination decides what happens at birth. The country whose passport the child will claim, or the country you will return to, decides whether that birth result is accepted there. Those are two legal systems and two lawyers.',
      zh: '目的地只管孩子生下来那一刻怎么登记。真正决定这份出生证回国认不认、能不能给孩子办护照的，是你的国籍国或居住国。这是两套法律，通常也得找两位律师看。',
    },
    link: { en: 'What to ask before you shortlist', zh: '列候选名单前先问清什么' },
    href: '/guides/surrogacy-law-questions-by-destination',
  },
  {
    id: 'resident-not-citizen',
    title: {
      en: 'Where you live and which passport you hold trigger different rules',
      zh: '常住地和手里拿的护照，管的是两摊不同的事',
    },
    body: {
      en: 'A rule about residents and a rule about citizens are not the same rule. Where you live tends to decide who treats you and where the birth gets registered; what passport you hold tends to decide what the child can claim. One sentence covering both is where a shortlist starts going wrong.',
      zh: '针对居民的规定和针对公民的规定不是一回事。你住在哪，通常决定了哪儿能接诊、出生在哪登记；你拿哪国护照，决定了孩子能申领什么身份。把这两件事混成一句话回答，名单八成从这儿就开始跑偏了。',
    },
    link: { en: 'Recognition where you live', zh: '看居住地怎么认定亲权' },
    href: '/guides/surrogacy-legal-considerations',
  },
  {
    id: 'donor-gametes',
    title: {
      en: 'Using a donor changes the medical plan, and sometimes closes a country off',
      zh: '用供卵或供精不只是医疗换个方案，有时直接把国家排除了',
    },
    body: {
      en: 'Whose egg, whose sperm and who carries the pregnancy are three separate decisions, and in some places a required genetic link is written into the provision itself. Decide that shape before you shortlist, because a route can close on exactly that question.',
      zh: '用谁的卵、谁的精、谁来怀，这是三个分开的决定。有些国家直接在法条里写死了必须和父母有基因联系，如果没先定好这块就去挑国家，后面很容易白忙活。',
    },
    link: { en: 'Gamete and surrogate options', zh: '看供卵、供精和代孕者的组合区别' },
    href: '/guides/egg-sperm-and-surrogate-options',
  },
  {
    id: 'parentage-concern',
    title: {
      en: 'If parentage moves after birth, put that wait into your calendar early',
      zh: '要等孩子生下来再转亲权的国家，把等待期从一开始就写进日程',
    },
    body: {
      en: 'In the United Kingdom the surrogate remains the legal mother at birth unless a parental order is obtained, and the arrangement itself is not enforceable. None of that rules the country out; it does mean a court application sits after the delivery, and the dates around it belong in your planning from the first conversation.',
      zh: '比如在英国，拿到亲权令之前，法律上生孩子的代孕者就是母亲，而且代孕协议本身不能强制执行。这不代表一定不能去，只是意味着孩子生完以后还有一段等法院判的时间，得从第一天就放进计划和预算里。',
    },
    link: { en: 'Read the United Kingdom record', zh: '看英国档案' },
    href: '/destinations/gb',
    cite: { code: 'gb', fact: 0 },
  },
  {
    id: 'cost-concern',
    title: { en: 'Same medical steps, wildly different price tags', zh: '一样的医疗流程，报价能差出一大截' },
    body: {
      en: 'What pulls two figures apart is usually outside the headline: who bills beyond the program itself, whose account holds the money while you wait, and what comes back if it stops midway. The published figures collected here are split line by line so those three can be read across two destinations.',
      zh: '把两份总价拉开的，往往不在封面那行大字里：谁在套餐外单独收费、等周期时钱放在谁的账户里、中途停了能退多少。我们把公开费用按条目拆开，就是方便你把这三块摆一起比。',
    },
    link: { en: 'Put two quotes side by side', zh: '把两份报价摆一起比' },
    href: '/tools/agency-quote-comparison',
  },
  {
    id: 'presence-concern',
    title: {
      en: 'Three different offices decide when you have to fly in',
      zh: '你要飞几趟、待多久，是三个不同的地方各定各的',
    },
    body: {
      en: 'How many trips, whose signature has to be witnessed, and how long the family must stay after the birth are three separate schedules, set by the clinic, the registrar and the court. They also change between programmes, so ask each office for its own list in writing.',
      zh: '飞几次、谁的签字必须本人到场、生完得在当地待几周，这三件事分别由诊所、登记机关和法院说了算，而且每个项目不一样，得分别找对应的人要书面时间表。',
    },
    link: { en: 'The process, stage by stage', zh: '一步步看完整流程' },
    href: '/guides/surrogacy-process',
  },
  {
    id: 'medical-concern',
    title: {
      en: 'Checking an agency or clinic means asking for actual paper',
      zh: '查一家机构靠不靠谱，别听口头介绍，直接要文件',
    },
    body: {
      en: 'Who is accountable for the treatment, what the licence actually covers, what the clinic says happens after a failed cycle, and who the contract binds. All four have answers, and the answers are documents rather than paragraphs of copy.',
      zh: '治疗出了问题谁担责、牌照到底管哪块、周期失败后怎么处理、合同签的是哪家实体。这四个问题都有标准答案，但答案长在合同和执照里，不在官网文案里。',
    },
    link: { en: 'How to evaluate an agency before you sign', zh: '签约前怎么查一家机构' },
    href: '/guides/choosing-a-surrogacy-agency',
  },
  {
    id: 'eligibility-concern',
    title: {
      en: 'Ask for the statute, not "how many families like yours we’ve helped"',
      zh: '让他们拿法条原文，别只听“我们帮过很多跟你一样的家庭”',
    },
    body: {
      en: 'How many families in your situation a provider has placed tells you something about that provider. It cannot tell you what a provision says, and it cannot promise anything about your case. Get the citation for who may commission, then have a lawyer in that jurisdiction confirm it reaches you.',
      zh: '一家机构做过多少类似案例，只能说明它以前接过单，证明不了法律条文怎么写，也保不了你这次不出事。先要到具体的条文出处，再找当地律师确认能不能套在你身上。',
    },
    link: { en: 'The destination records', zh: '看各国档案' },
    href: '/destinations',
  },
  {
    id: 'budget-unknown',
    title: { en: 'List the costs before you start ranking countries', zh: '先列清楚有哪些花销，再去挑国家' },
    body: {
      en: 'Without an item list, every destination looks affordable and every quote looks complete. Canada shows what scope can do on its own: paying a surrogate is prohibited there, while reimbursement of her regulated expenses is permitted and documented, so the shape of the money comes out of the law rather than out of the market.',
      zh: '手里没一份费用清单的时候，看哪个国家都觉得差不多，看哪份报价都像挺全的。比如加拿大，法律禁止给代孕者发报酬，但允许凭票据报销规定范围内的开支，账单长什么样是法律定下来的，不是市场喊出来的。',
    },
    link: { en: 'The costs a quote leaves out', zh: '看报价单常漏掉的费用' },
    href: '/guides/surrogacy-costs-outside-a-quote',
    cite: { code: 'ca', fact: 1 },
  },
  {
    id: 'budget-set',
    title: {
      en: 'Already have a rough number? Check what’s missing inside it',
      zh: '手里已经有个总价了？对照着看看里面缺了什么',
    },
    body: {
      en: 'Write the number down, list what it states it covers, then list what it does not. The gap between those two lists is the budget you will actually need, and it is the part a comparison of two headline figures never shows.',
      zh: '把数字写下来，左边列它明说包了什么，右边列它没写什么。两边差出来的那一块，才是你真正得预留的预算，光比两个封面总价根本看不出来。',
    },
    link: { en: 'What to budget for and what to verify', zh: '预算怎么列、哪几项必须核对' },
    href: '/guides/surrogacy-cost',
  },
  {
    id: 'travel-limited',
    title: {
      en: 'How long you can actually get off work narrows the map fast',
      zh: '你能请多久假出国，本身就是一道硬门槛',
    },
    body: {
      en: 'Some routes need two attended visits; some need the family in the country for weeks after the birth. Work out what you can actually commit before you read a destination as expensive or slow, and say it at the first conversation rather than discovering it at the fourth.',
      zh: '有的国家需要飞两趟，有的生完还得在当地待好几周。先算好自己能腾出多少时间，第一次聊就直接说清楚，别聊到第四轮才发现时间根本凑不上。',
    },
    link: { en: 'Ask how long the family must stay', zh: '把停留时长写进提问清单' },
    href: '/tools/destination-research-checklist',
  },
  {
    id: 'stage-exploring',
    title: {
      en: 'Learn the three legal setups before memorizing country rules',
      zh: '先分清法律的三种玩法，再去记具体国家',
    },
    body: {
      en: 'Legal systems decide their surrogacy positions in different ways: by statute, by court decision, or region by region. Once those shapes make sense to you, a country name starts telling you what to expect instead of what to hope.',
      zh: '各国定规矩的方式不一样：有的直接写成文法，有的靠法院一个个判，还有的按州或省各管各的。先把这三种架子弄明白，再看国家名字就不会光凭感觉猜了。',
    },
    link: { en: 'The destination records', zh: '看各国档案' },
    href: '/destinations',
  },
  {
    id: 'stage-comparing',
    title: {
      en: 'Same price in two countries doesn’t mean the same deal',
      zh: '两个国家花差不多钱，买到的东西可能完全两样',
    },
    body: {
      en: 'At an identical cost, one destination may name you at birth and another may not; one may need a single visit and another three; one may hold the money in escrow while another leaves it with a clinic. Set those beside the figures before you let the totals decide.',
      zh: '同样一笔预算，有的国家出生证直接写你名字，有的不写；有的飞一趟就行，有的要飞三趟；有的钱放独立托管，有的直接打给诊所。先把这些摆在价格旁边看，别光盯着总价拍板。',
    },
    link: { en: 'Compare them on the same questions', zh: '用同一套问题把它们比一遍' },
    href: '/tools/destination-research-checklist',
  },
  {
    id: 'stage-verifying',
    title: {
      en: 'Once you pick a country, run the checklist on it',
      zh: '国家大致定下来之后，拿着清单一项项过',
    },
    body: {
      en: 'Take the destination you have in mind through every question that has an owner, and write beside each one who answered it and when, in the document you download from the checklist. A question nobody will answer in writing is itself a finding, and usually a clearer one than whatever the provider says out loud.',
      zh: '把你相中的国家对着清单逐条问下去，在导出的文件里写清谁回的、哪天回的。要是哪道题兜了一圈没人肯写进文字里，这件事本身就已经替你回答了，往往比对方嘴上说得还清楚。',
    },
    link: { en: 'Open the research checklist', zh: '打开目的地研究清单' },
    href: '/tools/destination-research-checklist',
  },
  {
    id: 'timing-soon',
    title: {
      en: 'In a hurry? Call the lawyers before the clinic',
      zh: '想早点启动，反而应该先找律师，别先急着约诊所',
    },
    body: {
      en: 'Medical scheduling is usually the thing people chase first and the thing that moves fastest. A written view from a lawyer in the destination, and a second one in your own country, take longer to obtain, and they change what you should even be scheduling.',
      zh: '大家一着急最爱先约诊所，因为医疗排期响应最快。可真正耗时、而且会改写你整个计划的，是目的地律师和你本国律师的书面意见，这两边反而最该先约。',
    },
    link: { en: 'Download the questions to ask', zh: '下载要问的问题清单' },
    href: '/tools/destination-research-checklist',
  },
];

/** Who can actually settle each part of the list, including the part this site cannot. */
export const DESTINATION_OWNERS: { who: Bilingual; owns: Bilingual }[] = [
  {
    who: { en: 'A reproductive lawyer in the destination', zh: '目的地当地的生殖法律师' },
    owns: {
      en: 'Whether the rule covers your family, what the contract can bind, what the court will do and how long it takes.',
      zh: '规则是否覆盖您的家庭、合同得以约束何种事项、法院将作出何种处理，以及所需时长。',
    },
  },
  {
    who: { en: 'A lawyer where you are from or live', zh: '您来自或居住地的律师' },
    owns: {
      en: 'Whether your country accepts the birth result, who the legal parents are there, and what the child can enter on.',
      zh: '您所属的国家是否接受此项出生结果、在该国何者为法律上的父母，以及孩子凭何种证件入境。',
    },
  },
  {
    who: { en: 'The clinic', zh: '诊所' },
    owns: {
      en: 'The medical route, how many attempts sit inside a program, and what happens to stored material if it ends early.',
      zh: '医疗路径、一项疗程之内包含几次尝试，以及疗程提前结束时已冷冻保存的生殖材料将如何处理。',
    },
  },
  {
    who: { en: 'SurrogacyBase', zh: 'SurrogacyBase' },
    owns: {
      en: 'Sourced legal records, the questions to put to each of the above, and the comparison tools that keep their answers level.',
      zh: '附有来源的法律记录、应向前述各方提出的问题，以及使各方回答得以相互比较的工具。',
    },
  },
];

/** The strings the module script needs are serialized into the DOM, not imported by it. */
export type DestinationNotesChrome = {
  eyebrow: string;
  heading: string;
  intro: string;
  ownersHeading: string;
  ownersIntro: string;
  /**
   * Sits directly against the publisher link, so the space English needs is part of this string:
   * the full-width Chinese colon carries its own spacing and takes none.
   */
  sourceLabel: string;
  checkedLabel: string;
  copyButton: string;
  downloadButton: string;
  checklistLink: string;
  copyExplanation: string;
  copied: string;
  copyBlocked: string;
  export: {
    title: string;
    /** {date} is formatted with dateLocale below. */
    assembled: string;
    note: string;
    sourceLine: string;
    nextLine: string;
    ownerLine: string;
    /**
     * The markdown markers of the exported document (the `#` headings, the `- ` list bullets, the
     * autolink brackets) are assembled in the script, because they are document syntax and the same
     * in both languages; what is stored here is the wording around them. No angle brackets appear in
     * these templates, because the whole dictionary is serialized into one HTML attribute.
     */
    footer: string;
    filename: string;
    /** BCP 47 tag for the date stamped into the exported document. */
    dateLocale: string;
  };
};

export const DESTINATION_NOTES_CHROME: Record<Lang, DestinationNotesChrome> = {
  en: {
    eyebrow: 'Details that show up later',
    heading: 'What a country name on a map won’t tell you',
    intro:
      'The matrix above only tells you which countries allow surrogacy. The real snags show up one layer deeper: who goes on the birth certificate, what waits until after delivery, how many trips you’ll make, and what you’re actually allowed to pay. Anything tied to a statute here links right back to the source.',
    ownersHeading: 'Who can actually sign off on each part',
    ownersIntro:
      'Every note above ends with a real person who has to answer it. Here are the four sides, with what our site can and can’t cover listed last.',
    sourceLabel: 'Source: ',
    checkedLabel: 'checked {date}',
    copyButton: 'Copy the notes',
    downloadButton: 'Download as a document',
    checklistLink: 'Work through every question',
    copyExplanation:
      'Copying and downloading keep this list on your side: it is assembled in this browser into a text file you can send to a lawyer or paste into a note. Nothing is uploaded to us when you use them.',
    copied: 'Copied',
    copyBlocked: 'Copying is blocked here. Use Download instead.',
    export: {
      title: 'Destination research notes',
      assembled: 'Taken from the SurrogacyBase destination page on {date}.',
      note: 'A research plan, not a legal opinion and not a shortlist.',
      sourceLine: 'Source: {label}',
      nextLine: 'Next: {label}',
      ownerLine: '{who}: {owns}',
      footer: 'Assembled in the browser by SurrogacyBase from its own sourced records. Nothing was sent to a server.',
      filename: 'surrogacy-destination-notes.md',
      dateLocale: 'en-US',
    },
  },

  zh: {
    eyebrow: '往后走才会冒出来的事',
    heading: '光看一个国家名字，看不出下面这些卡点',
    intro:
      '上面的表只说明哪个国家让办。真正容易让人栽跟头的细节都在后面：出生证上写谁、生完还要等什么手续、人得飞几趟、钱能怎么付。凡是涉及法条的地方，下面都附了出处和核查日期。',
    ownersHeading: '这些问题最后分别找谁拍板',
    ownersIntro: '上面每条备忘背后都有对应的责任人。这四方干的活不一样，我们这个网站能帮到的那一块排在最后。',
    sourceLabel: '来源：',
    checkedLabel: '核查于 {date}',
    copyButton: '复制以下备注',
    downloadButton: '下载为文档',
    checklistLink: '逐题处理全部问题',
    copyExplanation:
      '复制与下载均使本清单留存于您一侧：其内容于本浏览器内整理为一个文本文件，您可将其发送给律师，或粘贴至笔记。整理与使用过程中不会有任何内容上传。',
    copied: '已复制',
    copyBlocked: '这里禁止复制。请改用下载。',
    export: {
      title: '目的地研究备注',
      assembled: '由 SurrogacyBase 目的地页面在 {date} 导出。',
      note: '本文件为研究计划，非法律意见，亦非候选名单。',
      sourceLine: '来源：{label}',
      nextLine: '下一步：{label}',
      ownerLine: '{who}：{owns}',
      footer: '本文件由 SurrogacyBase 在浏览器中依据本站自有之带来源记录整理而成，无任何内容被发送至服务器。',
      filename: 'surrogacy-destination-notes-zh.md',
      dateLocale: 'zh-CN',
    },
  },
};

