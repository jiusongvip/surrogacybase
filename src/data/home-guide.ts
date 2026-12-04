/*
 * The explanatory half of the homepage: what the word means, how the arrangement works, and
 * the sequence a journey actually runs through.
 *
 * These blocks exist because a reader arriving on "surrogacy meaning" or "how does surrogacy
 * work" needs an answer before being asked to compare countries. The country records and the
 * enquiry band stay in src/data/home.ts.
 *
 * Two rules hold here as everywhere else on the site.
 *
 *   - A sentence that states a legal position, a published figure or a professional body's
 *     stance carries a citation number pointing into HOME_SOURCES (src/data/home-evidence.ts).
 *     A claim that cannot be cited is written as a question, not as a fact.
 *   - The Chinese is written rather than translated word for word: full-width punctuation, and
 *     the terms Chinese readers use (代孕者, 意向父母, 亲权) rather than calques.
 *
 * The English headings carry the phrases people search for ("what surrogacy means", "how
 * surrogacy works", "the surrogacy process"); the body then has to earn the heading, which is
 * why each block says something the heading alone does not.
 */
import type { Lang } from '@/i18n/config';

/* ---------------------------------------------------------------------------------------------
 * 1. Meaning and definition
 * ------------------------------------------------------------------------------------------- */

export const HOME_MEANING: Record<Lang, {
  heading: string;
  lede: string;
  /** The one sentence a reader (or a machine) can quote: written to stand alone. */
  definitionLabel: string;
  definition: string;
  paragraphs: string[];
  terms: { term: string; body: string }[];
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'What people actually mean by surrogacy',
    lede:
      'People lump two very different setups under one word. In one, a lab-made embryo goes into the carrier. In the other, it’s her own egg. That single difference changes the medicine, the law, and the bill.',
    definitionLabel: 'Definition',
    definition:
      'Surrogacy is an arrangement in which a woman carries a pregnancy and gives birth to a child who will be raised by someone else, usually the intended parents who commissioned the pregnancy.',
    paragraphs: [
      'In ordinary use the word covers everything: treatment, contract, money, paperwork. In law it is narrower, and each legal system answers three questions separately: who the parent is on the day of birth, whether the agreement can be enforced, and what may be paid. A clinic can answer only for the country it operates in.',
      'A country can permit the arrangement and still name the carrier as the mother on the birth record. A contract cannot change that. What changes it is the court or registry step afterwards.',
    ],
    terms: [
      {
        term: 'Gestational surrogacy',
        body:
          'An embryo created by in vitro fertilisation is transferred to the carrier, who has no genetic link to the child.',
      },
      {
        term: 'Traditional surrogacy',
        body:
          'The carrier provides the egg and is genetically related to the child. Conception is usually by insemination rather than embryo transfer.',
      },
      {
        term: 'Intended parents',
        body:
          'The people who commission the pregnancy and will raise the child. They may be a couple or a single person, and the law where the birth happens decides whether the route is open to them.',
      },
      {
        term: 'Parentage',
        body:
          'Who the law treats as the child’s legal parents. Some systems settle it at birth; others move it afterwards by court order. Until it is settled, the documents that get the child home cannot be issued.',
      },
    ],
    link: { label: 'Whose egg, whose pregnancy, and what each changes', href: '/guides/egg-sperm-and-surrogate-options' },
  },
  zh: {
    heading: '先说清楚，代孕其实分两种',
    lede:
      '嘴上都叫“代孕”，实际是两码事。一种是在实验室配好胚胎再放进代孕者肚子里；另一种直接用代孕者自己的卵子。选哪一种，后面的医疗、法律和花销完全不是一回事。',
    definitionLabel: '定义',
    definition:
      '代孕是一种安排：一位女性怀胎并分娩，孩子出生后由他人抚养，通常是委托这次怀孕的意向父母。',
    paragraphs: [
      '日常用法里，这个词涵盖治疗、合同、费用与证件的全部环节。法律上的含义窄得多。诊所只能回答它所在国家的那一部分。',
      '一个国家可以允许代孕，但出生记录的母亲一栏写的仍是代孕者。合同改变不了这一点，变更要经过之后的法院或登记程序。',
    ],
    terms: [
      {
        term: '妊娠代孕',
        body: '通过体外受精形成胚胎后移植到代孕者体内，她与孩子没有基因关系。',
      },
      {
        term: '传统代孕',
        body: '由代孕者本人提供卵子，她与孩子存在基因关系。受孕通常通过人工授精完成，而不是胚胎移植。',
      },
      {
        term: '意向父母',
        body:
          '委托这次怀孕、并将抚养孩子的人。可能是一对伴侣，也可能是单身个人；孩子出生地的法律，决定这条路是否对他们开放。',
      },
      {
        term: '亲权',
        body: '法律认定谁是孩子的父母。有的体系在出生时一次确定，有的要在此后由法院裁定；认定完成之前，无法签发把孩子带回家所需的证件。',
      },
    ],
    link: { label: '用谁的卵、谁来怀，会改变什么', href: '/guides/egg-sperm-and-surrogate-options' },
  },
};

/* ---------------------------------------------------------------------------------------------
 * 2. How it works
 * ------------------------------------------------------------------------------------------- */

export const HOME_MECHANICS: Record<Lang, {
  heading: string;
  lede: string;
  steps: { title: string; body: string; cite?: number }[];
  compare: {
    title: string;
    caption: string;
    gestational: string;
    traditional: string;
    rows: { label: string; gestational: string; traditional: string }[];
    note: string;
  };
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'Five separate pieces people treat like one package',
    lede:
      'A surrogacy plan is really five different jobs stitched together: the embryo, the screening, the contract, the birth, and the paperwork home. Different people run each one, and any of them can break on its own.',
    steps: [
      {
        title: 'First, making an embryo in a lab',
        body:
          'In gestational surrogacy the eggs and sperm come from the intended parents, from one of them and a donor, or from two donors. Fertilisation happens in a laboratory and the resulting embryo is transferred to the carrier. No genetic material comes from her.',
      },
      {
        title: 'Both sides get screened before treatment starts',
        body:
          'The intended parents complete a fertility work-up; the carrier completes medical and psychological screening. FIGO, the international obstetric body, treats psychological screening and continuing support for both parties as mandatory rather than optional.',
        cite: 1,
      },
      {
        title: 'Agree on the money on paper, then fund escrow',
        body:
          'The agreement sets out the stages, the payments attached to them, what happens if the pregnancy does not start, and who decides what during it. US professional guidance is that the money sits in an escrow account named in the agreement, funded before the first transfer.',
        cite: 4,
      },
      {
        title: 'Who counts as the mother depends on where the birth happens',
        body:
          'In some systems the intended parents are named on the birth record at birth. In others the woman who gives birth is the legal mother whatever the agreement said, and parentage moves afterwards through a court. The United Kingdom is the second kind.',
        cite: 2,
      },
      {
        title: 'The flight home waits on a court order and a passport',
        body:
          'After the birth comes an application, a hearing or a registry step, and then a passport or consular document for the child. In England and Wales that route typically takes six months to a year, so the date you can fly home is set by the court, not by the due date.',
        cite: 3,
      },
    ],
    compare: {
      title: 'Gestational vs. traditional, side by side',
      caption: 'How gestational and traditional surrogacy differ, and what each implies',
      gestational: 'Gestational surrogacy',
      traditional: 'Traditional surrogacy',
      rows: [
        { label: 'Whose egg', gestational: 'An intended parent’s, or a donor’s', traditional: 'The carrier’s own' },
        { label: 'Genetic link to the carrier', gestational: 'None', traditional: 'Yes' },
        { label: 'Usual route to pregnancy', gestational: 'IVF, then embryo transfer', traditional: 'Insemination' },
        {
          label: 'Professional position',
          gestational: 'Supported by FIGO as an arrangement',
          traditional: 'Discouraged, where the carrier agrees in advance to give up a child she is related to',
        },
      ],
      note:
        'Legality where you live, and whether you would be recognised as the parent, are not in this table. Both depend on the country, and the country records below take them one at a time.',
    },
    link: { label: 'The five documents before a first transfer', href: '/guides/documents-before-embryo-transfer' },
  },
  zh: {
    heading: '看着是一个项目，实际要分开办五件事',
    lede:
      '别把它想成打包买的一件商品，实际上是胚胎、筛查、合同、分娩和回国手续这五摊分开的事。管事的不是同一批人，哪一环掉链子都会卡住。',
    steps: [
      {
        title: '胚胎在实验室里先配好',
        body:
          '在妊娠代孕中，卵子与精子来自意向父母、来自其中一方与一位捐赠者，或来自两位捐赠者。受精在实验室完成，形成的胚胎再移植到代孕者体内。她本人不提供任何遗传物质。',
      },
      {
        title: '动真格治疗前，两边都得做筛查',
        body:
          '意向父母完成生育能力评估；代孕者完成医学与心理筛查。国际妇产科联盟（FIGO）认为，双方的心理筛查与持续支持应当为强制。',
        cite: 1,
      },
      {
        title: '钱先写进合同，再打进托管账户',
        body:
          '协议写明各阶段、与各阶段对应的付款、没有怀上时怎么处理，以及孕期中谁决定什么。美国的专业指引要求：钱放进协议指定的托管账户，并在第一次移植前完成注资。',
        cite: 4,
      },
      {
        title: '生下来谁算妈，完全看在哪个国家生',
        body:
          '部分体系在出生时就把意向父母登记在出生记录上。另一些体系中，无论协议怎么写，分娩的女性都是法律上的母亲，亲权要在此后经法院转移。英国属于后一种。',
        cite: 2,
      },
      {
        title: '能不能带孩子飞回家，等的是法院和护照',
        body:
          '出生之后是申请、开庭或登记手续，然后是孩子的护照或领事文件。在英格兰与威尔士，这道程序通常要六个月到一年，所以回程的日期由法院定，而不是由预产期定。',
        cite: 3,
      },
    ],
    compare: {
      title: '两种代孕摆一起对比',
      caption: '妊娠代孕与传统代孕的差别，以及各自意味着什么',
      gestational: '妊娠代孕',
      traditional: '传统代孕',
      rows: [
        { label: '卵子来自谁', gestational: '意向父母，或捐赠者', traditional: '代孕者本人' },
        { label: '与代孕者的基因关系', gestational: '没有', traditional: '有' },
        { label: '通常的受孕方式', gestational: '体外受精后移植胚胎', traditional: '人工授精' },
        {
          label: '专业立场',
          gestational: 'FIGO 支持这种安排',
          traditional: '不鼓励，尤其是代孕者事先同意放弃与其有基因关系的孩子',
        },
      ],
      note:
        '在您住的地方是否合法、您会不会被承认为孩子的父母，这两件事不在表里。它们取决于国家，下面逐个国家的记录会分别说明。',
    },
    link: { label: '第一次移植前要签的 5 份文件', href: '/guides/documents-before-embryo-transfer' },
  },
};

/* ---------------------------------------------------------------------------------------------
 * 3. The process
 * ------------------------------------------------------------------------------------------- */

export const HOME_PROCESS: Record<Lang, {
  heading: string;
  lede: string;
  stages: { title: string; body: string }[];
  note: string;
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'How a surrogacy journey actually unfolds, stage by stage',
    lede:
      'Nine stages, roughly in the order you hit them. The sequence shifts depending on the country and whether you need donor eggs or sperm. What never moves is the legal work: half sits up front before treatment, the other half waits until after the baby arrives.',
    stages: [
      {
        title: 'Start with your own limits',
        body:
          'Medical history, the legal shape of your family, and the budget you can actually hold. Each one removes options before anything is booked.',
      },
      {
        title: 'Pick the country before you fall for a clinic',
        body:
          'The country is chosen on legal grounds. A clinic cannot make a route available that the law where it operates does not recognise.',
      },
      {
        title: 'Screening on both sides',
        body:
          'Your fertility work-up on one side, the carrier’s medical and psychological screening on the other, with independent counselling for both.',
      },
      {
        title: 'Matching with a carrier',
        body:
          'How a programme pairs you with a carrier, who decides, how long it takes, and what happens if no match is reached inside the stated window.',
      },
      {
        title: 'The contract and the escrow account',
        body:
          'The written arrangement, the escrow that funds it, the schedule of payments, and the refund terms if the programme stops.',
      },
      {
        title: 'Meds, monitoring, and transfer',
        body:
          'Medication, monitoring and the embryo transfer. From this point the schedule belongs to the clinic and to the carrier’s cycle, not to your diary.',
      },
      {
        title: 'The pregnancy itself',
        body:
          'Prenatal care, who attends appointments, who is told what, and which decisions belong to the carrier alone. Anything the agreement leaves open here will come up during the pregnancy.',
      },
      {
        title: 'Birth and legal parentage',
        body:
          'Registration at birth, then the application or court step that makes you the legal parent. It happens after the birth and can take months, so it belongs in the timeline and the budget from the start.',
      },
      {
        title: 'Getting the baby home',
        body:
          'A passport or consular document, exit formalities, and whatever your own country requires to recognise the arrangement. In a study of 40,177 US transfers to a carrier between 2014 and 2020, 32 per cent were for intended parents living outside the country.',
      },
    ],
    note:
      'Before you pay, ask who runs stage four (matching) and who runs stage eight (birth and parentage), and ask for the answer in writing.',
    link: { label: 'Who does what at each stage', href: '/guides/surrogacy-process' },
  },
  zh: {
    heading: '真走起来，大概要过这九道关',
    lede:
      '这九步按大家平时撞上的先后排。具体顺序会跟着国家走，也看用不用供卵供精。唯一躲不掉的是法律那块：一半卡在治疗前，另一半得等孩子生下来再办。',
    stages: [
      {
        title: '先摸清自己的底牌',
        body: '病史、您的家庭构成在法律上的认定，以及您实际能够承担的预算。这三项在预订任何服务之前，就会先排除一批选项。',
      },
      {
        title: '定好国家，再去挑诊所',
        body: '国家是按法律理由选的。诊所无法提供一条它所在国家的法律不承认的路径。',
      },
      {
        title: '两边都要过筛查',
        body: '一边是您的生育能力评估，另一边是代孕者的医学与心理筛查，双方都需要独立咨询。',
      },
      {
        title: '匹配代孕者',
        body: '项目如何把您与代孕者配到一起、由谁决定、需要多久，以及若在约定期限内没有匹配成功会怎样。',
      },
      {
        title: '签合同，把钱打进托管',
        body: '书面安排、为它注资的托管账户、付款时间表，以及项目中止时的退款条款。',
      },
      {
        title: '进周期、用药、移植',
        body: '用药、监测与胚胎移植。从这里开始，时间安排取决于诊所与代孕者的周期，而不取决于您的日程。',
      },
      {
        title: '怀上之后的九个月',
        body: '产前检查、谁陪同就诊、谁接收什么信息，以及哪些决定只属于代孕者。协议没有写明的部分，都会在孕期出现。',
      },
      {
        title: '孩子出生，接着办亲权',
        body: '出生登记，然后是让您成为法律父母的申请或开庭。它在孩子出生之后，可能耗时数月，所以一开始就要放进时间表和预算里。',
      },
      {
        title: '办证件，把孩子带回家',
        body: '护照或领事文件、出境手续，以及您本国为承认这项安排所要求的材料。一项覆盖 2014 至 2020 年美国 40,177 例代孕移植的研究显示，32% 的意向父母居住在其他国家。',
      },
    ],
    note: '付款之前，问清楚第四阶段（匹配）与第八阶段（出生与亲权）分别由谁负责，并请对方以书面形式答复。',
    link: { label: '每个阶段谁在做什么', href: '/guides/surrogacy-process' },
  },
};

/* ---------------------------------------------------------------------------------------------
 * 3b. Who is involved
 * ------------------------------------------------------------------------------------------- */

export const HOME_PEOPLE: Record<Lang, {
  heading: string;
  lede: string;
  roles: { role: string; body: string }[];
  link: { label: string; href: string };
}> = {
  en: {
    heading: 'Who’s in the room, and what each side actually handles',
    lede:
      'Several parties touch the same pregnancy, and they don’t all share your incentives. Most trouble starts when you assume one of them is covering a step that actually belongs to someone else.',
    roles: [
      {
        role: 'Intended parents',
        body:
          'Commission the pregnancy and will raise the child. They fund the programme, choose the destination, and handle parentage after the birth.',
      },
      {
        role: 'Gestational carrier',
        body:
          'Carries and delivers the pregnancy. In gestational surrogacy she has no genetic link to the child, completes medical and psychological screening, and keeps some decisions during the pregnancy.',
      },
      {
        role: 'Fertility clinic',
        body:
          'Runs ovarian stimulation, egg or sperm retrieval, embryo creation and transfer, and prenatal care. A clinic can only advise on the law where it operates.',
      },
      {
        role: 'Lawyers, separate for each side',
        body:
          'Draft the agreement and handle parentage and cross-border paperwork. Separate representation is recommended and in some places required.',
      },
      {
        role: 'Escrow company',
        body:
          'Holds and releases funds at the milestones the agreement sets, typically funded before the first embryo transfer.',
      },
      {
        role: 'Agency or coordinator (not always used)',
        body:
          'Where one is used: matching, screening coordination and case management. Whether it is involved, and what it charges, varies and should be written down.',
      },
    ],
    link: { label: 'What each party takes on, stage by stage', href: '/guides/surrogacy-process' },
  },
  zh: {
    heading: '这事牵扯到六方人，各有各的盘算和分工',
    lede:
      '一次代孕要跟好几拨人打交道，他们收不同的钱，担不同的责，并不都天然站在你这边。很多麻烦，就是从以为“机构会替我兜底”开始的。',
    roles: [
      {
        role: '意向父母',
        body: '委托这次怀孕、并计划抚养孩子的人。负责前期评估、选择目的地、承担费用，并在出生后办理亲权手续。',
      },
      {
        role: '代孕者（妊娠代孕中的孕母）',
        body: '承担怀孕与分娩。在妊娠代孕中，她与孩子没有基因关系，要经过医学与心理筛查，孕期的部分医疗决定属于她本人。',
      },
      {
        role: '生育诊所 / IVF 中心',
        body: '负责促排、取卵或取精、胚胎培养与移植，以及产前检查。诊所只能就它所在国家的规定给出意见。',
      },
      {
        role: '律师（两边必须各请各的）',
        body: '起草协议，处理亲权转移与跨国文件。意向父母与代孕者通常各有独立代理，部分地区这是强制要求。',
      },
      {
        role: '第三方托管账户',
        body: '按协议约定的里程碑管理付款，钱通常在第一次移植之前完成注资。',
      },
      {
        role: '代理机构 / 协调方（不是必须有）',
        body: '负责匹配、筛查协调与个案管理。它是否参与、收费多少，因项目而异，应写进协议。',
      },
    ],
    link: { label: '代孕流程里各方分别负责什么', href: '/guides/surrogacy-process' },
  },
};
