import type { Lang } from './config';
import { SITE } from '@/const';

/*
 * The chrome: navigation, footer, and the small labels every page repeats.
 *
 * English values are copied from the files that used to hold them, so turning the bilingual
 * on does not silently restate a sentence on the indexed pages. Chinese is written here
 * rather than generated from a dictionary elsewhere, because these strings are the site's
 * own voice and a mistranslated nav label is a broken promise about what a page contains.
 *
 * Hrefs are per locale instead of computed, including the fragment cases (/#assessment,
 * /about#contact). A single helper that appended prefixes would have to special-case the
 * home page and every anchor, and getting it wrong produces a link that scrolls nowhere.
 *
 * Chinese uses full-width punctuation (，。：、) because that is how a Chinese sentence is
 * written; a half-width comma inside Han text reads as a typo to the reader this language
 * exists for. English keeps its own spacing, and each string carries its separators, so the
 * templates in the components stay one line in both languages.
 */

export type NavItem = { label: string; href: string };
export type FooterGroup = { heading: string; links: NavItem[] };

/**
 * One string in two languages, written together so a half cannot be added without the other.
 * `Record<Lang, …>` does the same job for a block of related strings; this is for a single
 * sentence sitting inside a list of items that are otherwise identical in both languages.
 */
export type Bilingual = { en: string; zh: string };

export const pick = (pair: Bilingual, lang: Lang) => pair[lang];

export const UI: Record<Lang, {
  skipLink: string;
  /** Accessible name for the floating control that returns the page to its top. */
  backToTop: string;
  primaryNavLabel: string;
  openNav: string;
  languageLabel: string;
  /** Tooltip on a greyed language entry: this page exists in no other language. */
  languageUnavailable: string;
  breadcrumbLabel: string;
  home: string;
  /** The alt text for the brand mark, which is a link to the home page in both languages. */
  brandAlt: string;
  undated: string;
  notYetDated: string;
  tagline: string;
  /** {year} and {site} are filled in by the footer. */
  copyright: string;
  /** Wraps the team signature link in the footer so both locales keep one sentence. */
  bylinePre: string;
  bylinePost: string;
  /**
   * The closing sentence, cut around its two links. Each piece carries its own spacing,
   * because English needs a space before "and" and Chinese needs none, and that belongs to
   * the language rather than to the template.
   */
  disclaimerPre: string;
  disclaimerTerms: string;
  disclaimerMid: string;
  disclaimerStandards: string;
  disclaimerEnd: string;
  siteDescription: string;
  nav: NavItem[];
  cta: NavItem;
  /** The header action, which opens the enquiry form in a dialog over the page you are on. */
  enquiryDialog: { title: string; subtitle: string; close: string };
  footerGroups: FooterGroup[];
  /** The single content type, spelled the way a card or a byline row shows it. */
  kinds: { guide: string };
  labels: {
    updated: string;
    firstPublished: string;
    readingTime: string;
    by: string;
  };
  time: {
    /** {n} is the estimated minutes. */
    minRead: string;
    minutes: string;
  };
  toc: { heading: string };
  sources: {
    heading: string;
    note: string;
    /** {date} is the formatted publication or check date, separators included. */
    published: string;
    checked: string;
    supports: string;
  };
  evidence: {
    frameworkHeading: string;
    frameworkBody: string;
    draftHeading: string;
    draftBody: string;
    /** English needs the singular at one; Chinese has no plural ending, so it repeats. */
    listedOne: string;
    listedMany: string;
    verifiedBody: string;
    nextDue: string;
  };
  table: {
    caption: string;
    destination: string;
    legalBasis: string;
    payment: string;
    checked: string;
    insufficient: string;
  };
  /**
   * The words printed around an admission row. Which family, which status and which qualification
   * are codes in src/data/jurisdictions, identical in both languages, so only these labels move.
   */
  admits: {
    heading: string;
    intro: string;
    /** {families} lists the types no source on the page settles. */
    notEstablished: string;
    /** Printed whole in place of the rows when a record carries none. */
    noneForRecord: string;
    /** The separator used when those types are named in one sentence. */
    join: string;
    family: {
      married: string;
      cohabiting: string;
      single: string;
      maleCouple: string;
      femaleCouple: string;
      international: string;
    };
    status: { open: string; closed: string; conditional: string };
    /** The short text a matrix cell carries, with `none` for a type no source settles. */
    cell: { open: string; closed: string; conditional: string; none: string };
    note: Record<'cohabit-one-year' | 'citizen-only' | 'bill-pending' | 'residence-required' | 'genetic-link', string>;
    matrix: {
      heading: string;
      intro: string;
      caption: string;
      destination: string;
      /**
       * The line above the list of qualifications behind the marked cells. A cell reading "on
       * conditions" or "open" is only half an answer when the record attaches a condition to it, and
       * that condition used to be printed on the destination page alone, so the matrix invited a
       * reader to act on the half.
       */
      legend: string;
    };
  };
  /**
   * The words printed around a cost figure. The number, its currency and its year are data in
   * src/data/jurisdictions, identical in both languages, so only these labels are translated.
   */
  costs: {
    heading: string;
    intro: string;
    none: string;
    table: string;
    tableNone: string;
    columns: { item: string; figure: string; source: string };
    /** The column head over the year a source's own numbers describe. */
    asOfYear: string;
    asOf: string;
    items: {
      medical: string;
      legal: string;
      recruiting: string;
      carrier: string;
      total: string;
    };
    /** {c} is the currency, {a} the lower figure and {b} the upper one. */
    shapes: {
      range: string;
      ceiling: string;
      floor: string;
      single: string;
    };
    currency: Record<'USD' | 'GBP' | 'EUR' | 'CAD' | 'COP', string>;
  };
  content: {
    keepReading: string;
    keepReadingNote: string;
    workingList: string;
    destinationRecords: string;
    faqHeading: string;
    reviewedBy: string;
    /** The board that carries the clinical review when no individual is named. */
    reviewedByTeam: string;
    /** The link text that opens a named reviewer's public credential. */
    credential: string;
  };
  /**
   * The wording of the guide and article listing pages, which used to live inside the route
   * files. They live here because one route file now serves both languages, and a page whose
   * chrome is assembled from a dictionary cannot have its headings written in one language.
   */
  pages: {
    articles: {
      title: string;
      titleTag: string;
      description: string;
      intro: string;
      startHeading: string;
      startIntro: string;
      /**
       * The four ways in, each paired by position with the article refs in ArticlesIndex. The
       * titles name the situation the reader is in, not the subject, because a reader who is
       * already looking for a subject has the grouped list further down the page.
       */
      paths: { title: string; body: string }[];
      allHeading: string;
      /**
       * The way out to the editorial policy. This page used to carry a whole section here, under a
       * heading that read "how each explainer is built", with three points: one question each, the
       * source beside the claim, a stated edge. The section is gone for two reasons. It restated the
       * intro one screen above it, and its framing - every piece written to one specification -
       * advertised a production line, which is the last thing a page of independent research should
       * put in front of a reader deciding whether to believe a figure. The substance survives in the
       * intro below; this link is for the reader who wants to see the checking itself.
       */
      standardsLink: string;
      emptyTitle: string;
      emptyBody: string;
      emptyAction: string;
    };
    detail: {
      destinationConditions: string;
      destinationConditionsNote: string;
    };
    /** One jurisdiction record, built from src/data/jurisdictions. */
    jurisdiction: {
      /** {name} is the country as the record writes it. */
      title: string;
      description: string;
      heading: string;
      intro: string;
      checked: string;
      insufficient: string;
      positions: {
        legalBasis: string;
        whoMayCommission: string;
        payment: string;
        parentage: string;
      };
      /**
       * The four cells printed above the prose. Each is read off a structured field of the record
       * rather than written by hand, so the strip cannot say something the record below does not
       * say, and a reader deciding whether to keep reading gets the answer before the argument.
       */
      atGlance: { basis: string; international: string; families: string; cost: string; noCost: string };
      /** The one-line qualifier under the family cell when the record admits nobody. */
      atGlanceNone: string;
      timelineTitle: string;
      timelineIntro: string;
      restsTitle: string;
      citeChecked: string;
      openTitle: string;
      openIntro: string;
      compareTitle: string;
      compareBody: string;
      legalFramework: string;
      openChecklist: string;
      compareBoard: string;
      documentsGuide: string;
      costFiguresLink: string;
      breadcrumb: string;
      /**
       * The "related reading" block at the foot of a country page. It surfaces the articles whose
       * jurisdictions field names this record's code, so a reader who came for the country also sees
       * the deeper pieces scoped to it. Empty for a record no article is scoped to, so the block is
       * simply not printed rather than shown empty.
       */
      relatedTitle: string;
      relatedIntro: string;
      /**
       * The legality map shown at the top of a country page whose rules are set below the national
       * level (a federation, or a country of separate legal systems). Rendered only when the record
       * carries subJurisdictions; for every other record the country page simply does not show it,
       * so no destination is invented to fill the space.
       */
      legalMap: {
        title: string;
        intro: string;
        permittedLabel: string;
        restrictedLabel: string;
        prohibitedLabel: string;
        unlegislatedLabel: string;
        unlegislatedNote: string;
      };
      /**
       * Full-guide sections that sit between the sourced legal core and the sources list. They are
       * generic across destinations (the legal/data above is the country-specific part) and each
       * links through to the matching guide, so the page reads as one guide without duplicating the
       * guide prose. The FAQ is a fixed-length tuple so the two dictionaries cannot drift.
       */
      guide: {
        processHeading: string;
        processIntro: string;
        processLink: string;
        /** The nine stages, generic across destinations. The skeleton sits on the page; the detail
         * lives in the process guide. A fixed-length tuple so the two dictionaries cannot drift. */
        processStages: [
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
          { title: string; blurb: string },
        ];
        contractHeading: string;
        contractIntro: string;
        contractLink: string;
        agencyHeading: string;
        agencyIntro: string;
        agencyLink: string;
        faqHeading: string;
        faq: [
          { q: string; a: string },
          { q: string; a: string },
          { q: string; a: string },
          { q: string; a: string },
          { q: string; a: string },
          { q: string; a: string },
          { q: string; a: string },
        ];
      };
    };
    /**
     * The destinations index. The counts below are tuple lengths on purpose: this page's four
     * factors, ten items, three legal shapes, five questions, four next steps and seven
     * standards are the structure of the argument, and a language that drops one of them is not
     * a shorter translation but a different page. The compiler fails the build on the mismatch,
     * so the shape cannot drift between the two dictionaries.
     *
     * The three model cards are not keyed by country, because each one is cited from a record by
     * index in the component. A point list shorter or longer than the citations would put a
     * translated sentence beside the wrong source.
     */
    destinations: {
      title: string;
      titleTag: string;
      description: string;
      /** The breadcrumb trail names this page in its short form, not in its title form. */
      breadcrumb: string;
      eyebrow: string;
      h1: string;
      lede: string;
      notice: string;
      ctaPick: string;
      ctaFactors: string;
      ctaCompare: string;
      /**
       * The three figures under the intro. The middle one counts sourced positions, not records: it
       * used to read "destinations backed by an openable source", which always printed the same
       * number as the first cell, since a record without a source is not published at all. Two
       * identical figures side by side advertise that one of them measures nothing.
       */
      stats: { recorded: string; sourced: string; lastCheck: string };
      picker: {
        heading: string;
        intro: string;
        /** {n} is the number of verified records. */
        count: string;
        open: string;
        noCost: string;
        insufficient: string;
        /** {names} is the flagged destinations joined with {join}. */
        thinNote: string;
        thinJoin: string;
        costNote: string;
        costLink: string;
        emptyTitle: string;
        emptyBody: string;
      };
      factors: {
        heading: string;
        intro: string;
        items: [
          { q: string; a: string; test: string },
          { q: string; a: string; test: string },
          { q: string; a: string; test: string },
          { q: string; a: string; test: string },
        ];
      };
      dimensions: {
        heading: string;
        paraA: string;
        paraB: string;
        link: string;
        items: [
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
          { q: string; ask: string },
        ];
      };
      models: {
        heading: string;
        intro: string;
        /** {published} and {verified} are formatted dates. */
        cite: string;
        items: [
          { name: string; where: string; plan: string; points: [string, string, string] },
          { name: string; where: string; plan: string; points: [string, string] },
          { name: string; where: string; plan: string; points: [string, string, string] },
        ];
      };
      questions: {
        heading: string;
        intro: string;
        items: [string, string, string, string, string];
        footnote: string;
        cta: string;
      };
      next: {
        heading: string;
        items: [
          { label: string; body: string },
          { label: string; body: string },
          { label: string; body: string },
          { label: string; body: string },
        ];
      };
      band: { heading: string; body: string; enquiry: string };
      standard: {
        heading: string;
        items: [string, string, string, string, string, string, string];
      };
      why: { heading: string; body: string; readTitle: string; readBody: string; link: string };
    };
  };
}> = {
  en: {
    skipLink: 'Skip to content',
    backToTop: 'Back to top',
    primaryNavLabel: 'Primary',
    openNav: 'Open navigation',
    languageLabel: 'Language',
    languageUnavailable: 'This page is not available in this language yet',
    breadcrumbLabel: 'Breadcrumb',
    home: 'Home',
    brandAlt: 'SurrogacyBase home',
    undated: 'undated',
    notYetDated: 'Not yet dated',
    tagline: SITE.tagline,
    copyright: '© {year} {site}. Informational content, not legal or medical advice.',
    bylinePre: 'Written and maintained by the ',
    bylinePost: '.',
    disclaimerPre: 'The full disclaimer is in our ',
    disclaimerTerms: 'terms of use',
    disclaimerMid: ' and ',
    disclaimerStandards: 'editorial policy',
    disclaimerEnd: '.',
    siteDescription: SITE.description,
    nav: [
      { label: 'Destinations', href: '/destinations' },
      { label: 'Costs & Quotes', href: '/costs' },
      { label: 'Guides', href: '/guides' },
      { label: 'How We Help', href: '/about' },
    ],
    cta: { label: 'Free 1-on-1 Q&A', href: '/#assessment' },
    enquiryDialog: {
      title: 'Free 1-on-1 chat on WhatsApp or WeChat',
      subtitle: 'Stuck on country rules, an agency quote, or parentage paperwork? Leave your handle and someone who knows these rules will reply in 1 to 2 working days, text or voice. We don’t pass your details to any clinic or agency unless you ask.',
      close: 'Close',
    },
    footerGroups: [
      {
        heading: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: 'All destinations', href: '/destinations' },
          { label: 'Costs & quotes', href: '/costs' },
          { label: 'The process', href: '/#process' },
          { label: 'All tools', href: '/tools' },
        ],
      },
      {
        heading: 'Destinations',
        links: [
          { label: 'United States', href: '/destinations/us' },
          { label: 'Georgia', href: '/destinations/ge' },
          { label: 'Colombia', href: '/destinations/co' },
          { label: 'Ukraine', href: '/destinations/ua' },
          { label: 'Kazakhstan', href: '/destinations/kz' },
          { label: 'United Kingdom', href: '/destinations/gb' },
          { label: 'Canada', href: '/destinations/ca' },
          { label: 'Greece', href: '/destinations/gr' },
        ],
      },
      {
        heading: 'Guides',
        links: [
          { label: 'All guides', href: '/guides' },
          { label: 'Cost guide', href: '/guides/surrogacy-cost' },
          { label: 'Cost by country', href: '/guides/surrogacy-cost-by-country' },
          { label: 'Law and parentage', href: '/guides/surrogacy-legal-considerations' },
          { label: 'Law changes by date', href: '/guides/surrogacy-law-changes-by-date' },
          { label: 'Refund guarantees', href: '/guides/surrogacy-refund-guarantee' },
        ],
      },
      {
        heading: 'About and legal',
        links: [
          { label: 'About us', href: '/about' },
          { label: 'Editorial policy', href: '/editorial-policy' },
          { label: 'Contact us', href: '/about#contact' },
          { label: 'Privacy policy', href: '/privacy' },
          { label: 'Terms of use', href: '/terms' },
        ],
      },
    ],
    kinds: { guide: 'Guide' },
    labels: {
      updated: 'Updated',
      firstPublished: 'First published',
      readingTime: 'Reading time',
      by: 'By',
    },
    time: { minRead: '{n} min read', minutes: '{n} min' },
    toc: { heading: 'On this page' },
    sources: {
      heading: 'Sources',
      note: 'Every entry names the sentence above it that it supports. Open the link to read the source yourself.',
      published: ', published {date}',
      checked: ' · checked {date}',
      supports: 'Supports: {text}',
    },
    evidence: {
      frameworkHeading: 'What is set out here is a method, not a finding',
      frameworkBody:
        'These questions are settled by your own case: a lawyer reading your facts, a clinic stating what it actually does, a contract putting it in writing.',
      draftHeading: 'Still being researched',
      draftBody:
        'The claims here have not yet been checked against a source you can open, so they are not published as findings.',
      listedOne: '1 source listed',
      listedMany: '{n} sources listed',
      verifiedBody: 'Every factual claim here traces to one of the entries in the source list below.',
      nextDue: 'Next verification due {date}.',
    },
    table: {
      caption: 'Verified surrogacy rules by destination, with the date each position was checked',
      destination: 'Destination',
      legalBasis: 'Legal basis',
      payment: 'Payment',
      checked: 'Checked',
      insufficient: 'Not enough verified material to recommend it',
    },
    admits: {
      heading: 'Which families can actually use this route',
      intro:
        'Every row below comes from the same legal sources above. A family type only shows up here if the law actually mentions it.',
      notEstablished: 'No source listed above settles the position for: {families}.',
      noneForRecord:
        'None of the sources behind this record states which family types may use this route, so no answer is claimed here for any of them.',
      join: ', ',
      family: {
        married: 'A married couple',
        cohabiting: 'A couple living together',
        single: 'A single person',
        maleCouple: 'Two men as intended parents',
        femaleCouple: 'Two women as intended parents',
        international: 'Intended parents living abroad',
      },
      /**
       * Stated as a verdict on the family type, since the family type is what sits beside it. The
       * old pair read "open" and "not open", which is a description of a door rather than of a
       * rule, and it invited a reader to take "not open" for a refusal the sources had made.
       */
      status: { open: 'Permitted', closed: 'Not permitted', conditional: 'Permitted on conditions' },
      cell: { open: 'Permitted', closed: 'Not permitted', conditional: 'On conditions', none: 'Not settled' },
      note: {
        'cohabit-one-year': 'The same rule reaches a man and a woman who have lived together for at least one year.',
        'citizen-only': 'Marriage is not enough by itself: the rule names Kazakh citizenship as well.',
        'bill-pending': 'A bill registered in August 2026 would remove foreign intended parents from this route. It has not been adopted.',
        'residence-required': 'Both the intending parents and the woman carrying must hold permanent residence in Greece.',
        'genetic-link': 'At least one applicant has to be genetically related to the child.',
      },
      matrix: {
        heading: 'Who each country lets apply',
        intro:
          'Read across for one country, down for one family type. "Not settled" means our sources don’t clearly say one way or the other, not that the country has no rule.',
        caption: 'Which family types each destination admits, limited to what the sources listed here establish',
        destination: 'Destination',
        legend: 'The conditions behind a marked cell, with the record they come from',
      },
    },
    costs: {
      heading: 'What public sources say it costs here',
      intro:
        "Every number below was published by a named source, in its own currency, for the year shown. Treat these as dated reference points rather than a quote, and click any row to check the original page.",
      none:
        'No cost figure is published here. The payment position above says what may be paid under the rules of this destination, and the questions below say what no source settled.',
      table: 'Cost figures',
      tableNone: 'None published',
      columns: { item: 'What the line covers', figure: 'Figure', source: 'Published by' },
      asOfYear: 'Year the figures describe',
      asOf: '{year} figures',
      items: {
        medical: 'Medical treatment',
        legal: 'Legal work',
        recruiting: 'Recruiting a carrier',
        carrier: 'Paid to the carrier',
        total: 'Whole program',
      },
      shapes: {
        range: '{c}{a} to {b}',
        ceiling: '{c} up to {b}',
        floor: '{c}{a} or more',
        single: '{c}{a}',
      },
      currency: { USD: 'US$', GBP: '£', EUR: '€', CAD: 'C$', COP: 'COL$' },
    },
    content: {
      keepReading: 'Worth reading next',
      keepReadingNote: 'These pick up the next piece of the same decision.',
      workingList: 'Put this into a working checklist',
      destinationRecords: 'Country records mentioned here',
      faqHeading: 'Questions people usually ask',
      reviewedBy: 'Reviewed by {name}, {role}.',
      reviewedByTeam: 'Reviewed by the {board}.',
      credential: 'Public credential',
    },
    pages: {
      articles: {
        title: 'Guides',
        titleTag: 'Surrogacy Guides: Law, Cost and Process',
        description:
          'Guides on surrogacy law, cost, destinations, agency selection, process and preparation, each written to one standard and citing a source you can open.',
        intro:
          'Every guide tackles one real sticking point: eligibility, costs, vetting an agency, the timeline, or getting the baby’s paperwork sorted, with the original source linked right under it.',
        startHeading: 'Jump to whatever you’re stuck on right now',
        startIntro: 'No need to read from top to bottom. Pick the decision sitting in front of you.',
        paths: [
          {
            title: 'Trying to figure out the real budget',
            body: 'Why there’s no real average, what quotes leave off, how escrow works, and what refund guarantees actually cover.',
          },
          {
            title: 'Narrowing down a country',
            body: 'The legal questions that rule places out, the paperwork your child needs to fly home, and the deadlines nobody mentions early.',
          },
          {
            title: 'Deciding who you’re going to trust',
            body: 'Agency, clinic, and carrier are three separate calls: what a profile skips, and what has to be signed before a transfer.',
          },
          {
            title: 'Making sense of success rates',
            body: 'How clinics count success rates, what the biggest US transfer dataset actually shows, and what changes after a failed cycle.',
          },
        ],
        allHeading: 'All guides by topic',
        standardsLink: 'How sources are checked',
        emptyTitle: 'No guides published yet',
        emptyBody:
          'A guide is published once every claim in it has been checked against a named source. They appear one at a time.',
        emptyAction: 'Read the research standards',
      },
      detail: {
        destinationConditions: 'Destination conditions',
        destinationConditionsNote: 'Compare what the law actually says.',
      },
      jurisdiction: {
        title: 'Surrogacy in {name}',
        description:
          'Surrogacy in {name}: legal basis, the process, costs, contracts and how parentage is set after birth. Every position carries its source and check date.',
        heading: 'Surrogacy in {name}: the law, the costs, and how contracts hold up',
        intro:
          'Every point below links to its original source and the date someone checked it. When a rule depends on your specific setup, we say so instead of filling in the blank.',
        checked: 'Positions checked {date}',
        insufficient:
          'There is not enough verifiable public material on {name} for us to present it as a workable destination. Read it as a list of open questions, and take it to a lawyer qualified there before making any plan.',
        positions: {
          legalBasis: 'Legal basis',
          whoMayCommission: 'Who can apply',
          payment: 'What can be paid',
          parentage: 'Parentage at birth',
        },
        atGlance: {
          basis: 'Legal basis',
          international: 'Intended parents from abroad',
          families: 'Families named in the rule',
          cost: 'Published cost',
          noCost: 'None published',
        },
        atGlanceNone: 'No family type is named',
        timelineTitle: 'What changed, and when it happened',
        timelineIntro:
          'Dates come from the same sources below. If a bill was proposed and never passed, we still list it because leaving it out creates rumors.',
        restsTitle: 'Sources behind every point on this page',
        citeChecked: ', checked {date}',
        openTitle: 'Questions you still need a local lawyer for',
        openIntro:
          'Public sources in {name} don’t settle these cleanly. These are the exact questions worth paying a local lawyer to answer in writing.',
        compareTitle: 'Weighing a few countries at once?',
        compareBody:
          'Comparing countries only helps if you hold them to the same questions: who qualifies, how parentage works, what you can pay, and what happens if plans change.',
        legalFramework: 'Legal framework',
        openChecklist: 'Work through the checklist',
        compareBoard: 'Compare destinations side by side',
        documentsGuide: 'Documents after birth',
        costFiguresLink: 'See every published cost figure',
        breadcrumb: 'Destinations',
        relatedTitle: 'More reading on {name}',
        relatedIntro: 'Guides that dig into {name} and the snags people usually hit there.',
        legalMap: {
          title: 'Which states or regions allow it',
          intro: 'Here the rules aren’t set nationally, so where you go inside the country changes everything. Every region below comes from the same sources cited on this page.',
          permittedLabel: 'Expressly permitted by statute',
          restrictedLabel: 'Restricted or unenforceable',
          prohibitedLabel: 'Prohibited',
          unlegislatedLabel: 'No specific statute or case law',
          unlegislatedNote:
            'The remaining states and territories have no statute or published case law that this record found specifically permitting or prohibiting surrogacy. Each still has to be checked on its own before any plan is made.',
        },
        guide: {
          processHeading: 'How the process runs here, step by step',
          processIntro:
            'Surrogacy isn’t one big decision, it’s nine smaller ones stacked together. The order shifts by country and whether you need donor eggs or sperm. For the full walkthrough:',
          processLink: 'Read the full process guide',
          processStages: [
            {
              title: 'Start with your own limits',
              blurb:
                'Your medical, legal and financial facts come first, because they decide which destinations are open to you at all.',
            },
            {
              title: 'Pick the country before the clinic',
              blurb:
                'The place is chosen on legal grounds, before any money moves. The legal-considerations guide lists what to confirm.',
            },
            {
              title: 'Screening on both sides',
              blurb:
                'Your fertility work-up and the carrier’s medical and psychological screening. FIGO’s position is that psychological screening and ongoing support should be mandatory.',
            },
            {
              title: 'Matching',
              blurb:
                'How a programme pairs you with a carrier is where marketed and delivered service differ most. Ask in writing what happens if a match is not reached.',
            },
            {
              title: 'Contract and escrow',
              blurb:
                'Before treatment, the arrangement is set down in writing and should carry the funds, not just point at them. Escrow is usually funded before the first transfer.',
            },
            {
              title: 'Meds and transfer',
              blurb:
                'Medication and monitoring, then the embryo transfer. From here the timeline is no longer yours: clinic schedule and the carrier’s cycle decide.',
            },
            {
              title: 'Pregnancy',
              blurb:
                'Prenatal care is the obstetrician’s. What you pay for, and who decides, are contract questions that should already be settled.',
            },
            {
              title: 'Birth and parentage',
              blurb:
                'The parentage path decides what happens in the delivery room and after. Only a lawyer in that jurisdiction can say which path applies to you.',
            },
            {
              title: 'Getting the baby home',
              blurb:
                'Registration, passport or consular documents, and whatever your home country requires. Parents who travel to another country to give birth are not rare: a third of US surrogate transfers involved them.',
            },
          ],
          contractHeading: 'How much weight the contract actually carries',
          contractIntro:
            'Before any treatment starts, the deal should be on paper and tied to real escrow funds, not vague promises. What a solid contract needs to cover:',
          contractLink: 'Read the legal-considerations guide',
          agencyHeading: 'Picking an agency without getting sold to',
          agencyIntro:
            'An agency is the one party whose incentives don’t automatically line up with yours. We don’t publish recommended agency lists; instead, here is how to test one before you sign.',
          agencyLink: 'Read the agency-evaluation guide',
          faqHeading: 'Questions people usually ask',
          faq: [
            {
              q: 'Is surrogacy legal everywhere?',
              a: 'No. It ranges from explicitly permitted to prohibited, and within federal countries it varies by state or province. The legal basis for each destination is set out at the top of this page, with its source and the date it was checked.',
            },
            {
              q: 'Can intended parents from another country use this route?',
              a: 'It depends on the destination. The "intended parents from abroad" cell in the summary strip above says whether the sources behind this record admit foreign commissioning parents, and the admissions section below names the family types each rule opens to.',
            },
            {
              q: 'When is parentage settled?',
              a: 'That is the single biggest planning difference between systems. Some name an intended parent at birth; others treat the woman who gives birth as the legal mother until a court moves parentage afterwards. Which one applies to you only a lawyer in that jurisdiction can say.',
            },
            {
              q: 'What does the price usually include?',
              a: 'A programme price is built from several lines, and scope matters more than the headline total. The figures a source has published for this destination are in the cost table above, and the full breakdown of what a quote usually leaves out is in the cost guide.',
            },
            {
              q: 'Do I have to travel there myself?',
              a: 'Usually, yes, at least for some steps. Signing before treatment, attending a court or registrar, collecting documents and staying after the birth are separate requirements that often come from clinic practice and the court rather than the statute. How many trips you can make often narrows the field before cost does.',
            },
            {
              q: 'Is there an average surrogacy cost?',
              a: 'No single figure applies. The total depends on the destination, on what the programme includes, and on what a quote leaves out, so an average would hide the differences that decide whether a plan is feasible. The per-line figures on this page and the cost guide show why.',
            },
            {
              q: 'How does the child come home?',
              a: 'Birth registration, a passport or consular documents, and whatever your home country requires to recognise the arrangement. The steps differ by where the child is born and where you live, and the documents guide walks through them.',
            },
          ],
        },
      },
      destinations: {
        title: 'Surrogacy Destinations',
        titleTag: 'Surrogacy Destinations: Compare Laws and Costs',
        description:
          'Compare surrogacy destinations on eligibility, parentage at birth, payment rules, cost scope and attendance, with every legal position sourced and dated.',
        breadcrumb: 'Destinations',
        eyebrow: 'Sourced country records',
        h1: 'Which countries are actually open to your family?',
        lede:
          'Four things usually cut a country list down fast: whether the law covers your family setup, who goes on the birth certificate, what your budget actually buys, and how many trips you can make. Here is how eight legal systems stack up.',
        notice:
          'Surrogacy law varies between countries, and inside federal countries between states and provinces. It also turns on marital status, on whether a child is genetically yours, and on nationality and residence, and those are separate tests. Nothing here is legal advice about your situation: a country that permits surrogacy has not established that you may use that route, or that the country you live in will accept the birth result.',
        ctaPick: 'Read the records',
        ctaFactors: 'The four filters',
        ctaCompare: 'Compare side by side',
        stats: {
          recorded: 'Country records',
          sourced: 'Positions with a linkable source',
          lastCheck: 'Last checked',
        },
        picker: {
          heading: 'Pick a country to look inside',
          intro:
            'Each card opens the full record: legal basis, any published cost figures, and the open questions our sources couldn’t settle.',
          count: '{n} records, sorted by region',
          open: 'Open the record',
          noCost: 'None published',
          insufficient: 'Not fully verified',
          thinNote:
            'A flagged record is one whose openable sources do not yet establish a usable position: {names}. It stays listed so that a name you have seen elsewhere is not simply missing.',
          thinJoin: ' and ',
          costNote: 'Every published figure, grouped by the cost line it covers: ',
          costLink: 'Cost figures by line',
          emptyTitle: 'Nothing published yet',
          emptyBody:
            'A destination appears here once a dated primary legal source supports its position. The list grows at the pace of that.',
        },
        factors: {
          heading: 'Four filters that cut the shortlist fast',
          intro:
            'Ask these four in order. Each one drops unusable countries way faster than reading brochures.',
          items: [
            {
              q: 'Does the law actually name a family like yours?',
              a: 'That surrogacy is permitted there and that you are eligible are two different things. Where a provision says who may commission, it usually turns on marital status, a genetic link to the child, or the make-up of the family. A country described as surrogacy-friendly has answered another question.',
              test:
                'Something a person can point at in the text of a rule is a rule. Something that comes from how many families like yours a provider has placed is practice.',
            },
            {
              q: 'Who’s the legal parent on the day the baby is born?',
              a: 'In some systems an intended parent is named at birth. In others the woman who gives birth is the legal mother whatever the agreement said, and parentage only moves afterwards through a court. That one difference decides whether your planning ends at the delivery room or starts there.',
              test:
                'Ask for the sequence: who is a parent on the day of birth, what application exists afterwards, who hears it, and how long a determination actually takes.',
            },
            {
              q: 'What does your budget actually cover there?',
              a: 'A destination outside your budget is not worth researching, but what decides feasibility is scope rather than the total: which stages a program includes, what may lawfully be paid to the carrier, what bills outside the quote, and what returns to you if the program stops.',
              test:
                'Two quotes forty per cent apart can contain the same medicine. Compare item lists before comparing headline figures.',
            },
            {
              q: 'Can you actually fly in when they need you there?',
              a: 'Signing before treatment, attending a court, collecting documents and staying after the birth are four separate requirements, and they usually come from clinic practice, the registrar and the court rather than from the statute. How much you can travel often settles the field before the budget does.',
              test:
                'Get the attendance schedule in writing from whoever handles each step, and say up front how many travel windows you have.',
            },
          ],
        },
        dimensions: {
          heading: 'The ten things we check for every country',
          paraA:
            'Most people start with a spreadsheet of countries and one price column, which hides everything that actually decides whether a route works: birth parentage, how many trips you have to take, and who holds the cash while you wait. These ten fields are what every record here is built on.',
          paraB:
            'If a primary source backs it, we fill it in. If not, we leave it open and list the exact question at the bottom of the record.',
          link: 'How this site checks a source',
          items: [
            {
              q: 'Local legal framework',
              ask: 'Statute, case law, an assisted-reproduction act, or a state-by-state patchwork?',
            },
            {
              q: 'Who can apply',
              ask: 'Which intended parents the rule names, and whether a genetic link is required.',
            },
            {
              q: 'Nationality and residence',
              ask: 'Whether the rule reaches citizens, residents, or anyone who travels there.',
            },
            {
              q: 'Legal parentage at birth',
              ask: 'Who the law treats as the mother and the father before any order exists.',
            },
            {
              q: 'Procedure after the birth',
              ask: 'The application, the court or registry that hears it, and the realistic duration.',
            },
            {
              q: "The child's nationality and documents",
              ask: 'What nationality the child acquires, and what they leave the country on.',
            },
            {
              q: 'Payment rules',
              ask: 'What may be paid, to whom, in what amounts, and who has to authorise it.',
            },
            {
              q: 'Licensing and oversight',
              ask: 'Which body licenses the clinic, and what that license actually covers.',
            },
            {
              q: 'Attendance requirements',
              ask: 'Who must be present, for how long, and at which stages.',
            },
            {
              q: 'Source and check date',
              ask: 'Nothing in the column is left without a document behind it, dated.',
            },
          ],
        },
        models: {
          heading: 'Three very different ways countries regulate surrogacy',
          intro: 'Knowing which bucket a country sits in saves a lot of confusion later. Every bullet below comes straight from a sourced record.',
          cite: 'published {published}, read {verified}',
          items: [
            {
              name: 'Parentage only moves after the birth',
              where: 'United Kingdom, and any system with a court route after delivery',
              plan:
                'Planning cannot finish at the delivery. There is an application, a hearing, and a period in which the child is legally someone else\'s.',
              points: [
                'The surrogate is the legal mother unless a parental order is obtained, a written arrangement is not legally binding, and payment is limited to her reasonable expenses.',
                'Paying more than reasonable expenses has to be authorised by the family court before a parental order can be made, and advertising for or as a surrogate is illegal under the Surrogacy Arrangements Act 1985.',
                'Intended parents wait until the child is born and then apply to court, which the Law Commission describes as typically taking six months to a year. Its reform proposals would keep arrangements unenforceable, and the draft Bill is not law.',
              ],
            },
            {
              name: 'National law handles money; provinces handle parentage',
              where: 'Canada, and any federal system that legislates on money but not on birth',
              plan:
                'A country can be lawful to enter and still not be where your parentage order comes from. Read the reimbursement rules and the provincial birth rules as two separate documents.',
              points: [
                'Expenditures a surrogate incurs in relation to her surrogacy may be reimbursed, under subsection 12(1) of the Assisted Human Reproduction Act and the regulations made under it.',
                'The regulator lists what counts as reimbursable: travel, childcare, counselling, legal fees, medications, maternity clothing, prenatal classes, delivery, insurance, and lost work-related income before and after birth, with receipts required and records kept for six years.',
              ],
            },
            {
              name: 'No national rule at all; every state or province is different',
              where: 'United States, and any country where sub-national law governs',
              plan:
                'A country name tells you almost nothing. The state, province or region sets the rule, and recognition where you live is a further legal system on top of it.',
              points: [
                'Each state has its own laws about whether surrogacy is permitted and how it is regulated; there is no federal framework.',
                'Gestational surrogacy is expressly permitted by statute in 21 states in the survey we read, while several states have no statutes or published case law either permitting or prohibiting it.',
                'In Indiana and Nebraska gestational carrier contracts are unenforceable and against public policy, and Arizona residents are prohibited from entering into them.',
              ],
            },
          ],
        },
        questions: {
          heading: 'Five questions to get in writing before you shortlist a country',
          intro:
            'If nobody can answer these five on paper, that country isn’t ready to sit on your shortlist.',
          items: [
            'Which provision says who may commission here, and where is it published?',
            'Who is the legal mother and the legal father at birth, before any order exists?',
            'What travel document does the child leave on, and which authority issues it?',
            'What may be paid or reimbursed to the carrier, and what needs a court or regulator to authorise it?',
            'Which stages require me in person, and what happens if I cannot attend one of them?',
          ],
          footnote:
            'The full checklist holds thirty-three questions across seven groups, each with room beside it for who answered and when.',
          cta: 'Open the full checklist',
        },
        next: {
          heading: 'Where to go next',
          items: [
            {
              label: 'Law and parentage',
              body: 'Enforceability, parentage at birth, eligibility, what may be paid, and recognition where you live, in that order.',
            },
            {
              label: 'Cost guide',
              body: 'What a budget is made of, what a quote usually leaves out, and how the money actually moves.',
            },
            {
              label: 'Research checklist',
              body: 'Every question raised above, collected in one file you can work through and keep.',
            },
            {
              label: 'Quote comparison',
              body: 'Put two programs into the same rows and read the difference line by line.',
            },
          ],
        },
        band: {
          heading: 'Bring your shortlist and any quotes you already have',
          body:
            'We don’t give legal opinions and we don’t represent clinics or agencies. What we can do is look through your shortlist and quotes with you and turn the fuzzy parts into sharp questions for a local lawyer.',
          enquiry: 'Ask in a free chat',
        },
        standard: {
          heading: 'What goes into every country record',
          items: [
            'The legal basis: statute, case law, an assisted-reproduction act, or no single national rule.',
            'Who may commission, described as far as the sourced material goes.',
            'Each position with the document it came from, its publisher, and the date it was read.',
            'Payment rules stated as what the law permits, prohibits, or requires to be authorised.',
            'Parentage at birth and parentage afterwards, as two separate answers.',
            'The questions no source settled, including sources that would not open or sat behind a login.',
            'Every conclusion readable against its own document, so you are checking a source rather than accepting a finding.',
          ],
        },
        why: {
          heading: 'How to read one of these records',
          body:
            'Start with the legal basis, then check who is legally the parent at birth, and look at the price last. Whatever our sources couldn’t verify stays blank on purpose.',
          readTitle: 'Legal in the country doesn’t mean workable for you',
          readBody:
            'Eligibility, parentage, which court handles it, and what the child leaves the country on are four separate questions, and any one of them can fail alone.',
          link: 'Open the legal considerations guide',
        },
      },
    },
  },

  zh: {
    skipLink: '跳到主要内容',
    backToTop: '返回顶部',
    primaryNavLabel: '主导航',
    openNav: '打开导航',
    languageLabel: '语言',
    languageUnavailable: '该页面暂无此语言版本',
    breadcrumbLabel: '位置导航',
    home: '首页',
    brandAlt: 'SurrogacyBase 首页',
    undated: '无日期',
    notYetDated: '暂无日期',
    tagline: SITE.taglineZh,
    copyright: '© {year} {site}。内容为信息参考，不构成法律或医疗意见。',
    bylinePre: '本站由 ',
    bylinePost: ' 编写与维护。',
    disclaimerPre: '完整的免责声明见',
    disclaimerTerms: '使用条款',
    disclaimerMid: '与',
    disclaimerStandards: '编辑方针',
    disclaimerEnd: '。',
    siteDescription: '代孕的独立指引：比较目的地，把费用拆成条目，厘清亲权与国籍，在付款之前核对报价。',
    nav: [
      { label: '选国家', href: '/zh/destinations' },
      { label: '费用与报价', href: '/zh/costs' },
      { label: '避坑指南', href: '/zh/guides' },
      { label: '服务与关于', href: '/zh/about' },
    ],
    cta: { label: '免费 1 对 1 答疑', href: '/zh#assessment' },
    enquiryDialog: {
      title: '微信或 WhatsApp 免费聊一次',
      subtitle: '不管卡在选国家、看不懂机构报价单，还是对亲权和流程拿不准，留个联系方式就行。一般 1 到 2 个工作日内文字或语音回复，不经过你同意绝不转给任何诊所或机构。',
      close: '关闭',
    },
    footerGroups: [
      {
        heading: '探索',
        links: [
          { label: '首页', href: '/zh' },
          { label: '选国家', href: '/zh/destinations' },
          { label: '费用与报价', href: '/zh/costs' },
          { label: '代孕流程', href: '/zh#process' },
          { label: '全部决策工具', href: '/zh/tools' },
        ],
      },
      {
        heading: '热门目的地',
        links: [
          { label: '美国', href: '/zh/destinations/us' },
          { label: '格鲁吉亚', href: '/zh/destinations/ge' },
          { label: '哥伦比亚', href: '/zh/destinations/co' },
          { label: '乌克兰', href: '/zh/destinations/ua' },
          { label: '哈萨克斯坦', href: '/zh/destinations/kz' },
          { label: '英国', href: '/zh/destinations/gb' },
          { label: '加拿大', href: '/zh/destinations/ca' },
          { label: '希腊', href: '/zh/destinations/gr' },
        ],
      },
      {
        heading: '指南',
        links: [
          { label: '全部指南', href: '/zh/guides' },
          { label: '费用指南', href: '/zh/guides/surrogacy-cost' },
          { label: '各国费用对比', href: '/zh/guides/surrogacy-cost-by-country' },
          { label: '法律与亲权', href: '/zh/guides/surrogacy-legal-considerations' },
          { label: '法律变更时间线', href: '/zh/guides/surrogacy-law-changes-by-date' },
          { label: '退款保证解析', href: '/zh/guides/surrogacy-refund-guarantee' },
        ],
      },
      {
        heading: '关于与法律',
        links: [
          { label: '关于我们', href: '/zh/about' },
          { label: '编辑方针', href: '/zh/editorial-policy' },
          { label: '联系我们', href: '/zh/about#contact' },
          { label: '隐私政策', href: '/zh/privacy' },
          { label: '使用条款', href: '/zh/terms' },
        ],
      },
    ],
    kinds: { guide: '指南' },
    labels: {
      updated: '更新于',
      firstPublished: '首次发布',
      readingTime: '阅读时长',
      by: '作者',
    },
    time: { minRead: '约 {n} 分钟', minutes: '{n} 分钟' },
    toc: { heading: '本页内容' },
    sources: {
      heading: '来源',
      note: '每条来源均标明其所支撑的正文结论，点开链接即可自行核对。',
      published: '，发布于 {date}',
      checked: '，核查于 {date}',
      supports: '支撑的结论：{text}',
    },
    evidence: {
      frameworkHeading: '这里给出的是方法，不是结论',
      frameworkBody: '上述问题取决于您自身的情形：由律师审阅您的事实、由诊所说明其实际做法、由合同将其落于书面。',
      draftHeading: '仍在研究中',
      draftBody: '这里的结论还没有对照过您可以打开的来源，因此不作为结论发布。',
      listedOne: '已列出 1 条来源',
      listedMany: '已列出 {n} 条来源',
      verifiedBody: '这里的每一条事实性结论，都对得上文末来源列表中的某一条。',
      nextDue: '下次核查时间：{date}。',
    },
    table: {
      caption: '按目的地整理的已核查代孕规则，以及每一条立场的核查日期',
      destination: '目的地',
      legalBasis: '法律基础',
      payment: '费用模式',
      checked: '核查日期',
      insufficient: '可核实的材料不足，无法作为目的地推荐',
    },
    admits: {
      heading: '这里具体向哪些家庭开放',
      intro: '下面几行跟上面的法律结论来自同一批文件，只有法条明确写到的家庭类型才会标出来。',
      notEstablished: '上面列出的来源没有就以下类型给出结论：{families}。',
      noneForRecord: '这份记录背后的来源都没有写明这条路径向哪些家庭类型开放，因此这里不为其中任何一类给出答案。',
      join: '、',
      family: {
        married: '已婚伴侣',
        cohabiting: '共同生活的伴侣',
        single: '单身个人',
        maleCouple: '两位男性作为意向父母',
        femaleCouple: '两位女性作为意向父母',
        international: '居住在国外的意向父母',
      },
      status: { open: '允许', closed: '不允许', conditional: '允许，但有条件' },
      cell: { open: '允许', closed: '不允许', conditional: '有条件', none: '尚无结论' },
      note: {
        'cohabit-one-year': '同一条规则也覆盖共同生活至少一年的男女。',
        'citizen-only': '仅有婚姻并不足够：这条规则同时写明哈萨克斯坦国籍。',
        'bill-pending': '2026 年 8 月提交的一份法案拟将外国意向父母自该路径移除，尚未通过。',
        'residence-required': '意向父母双方与分娩的女性都必须持有希腊的永久居留。',
        'genetic-link': '至少一位申请人必须与孩子存在基因关系。',
      },
      matrix: {
        heading: '各国分别允许哪类家庭申请',
        intro: '横着看是一个国家，竖着看是一类家庭。标着“尚无结论”的意思是我们查到的来源还没写明，不代表那个国家不管这事。',
        caption: '各目的地允许的家庭类型，以本处所列来源所能确定为限',
        destination: '目的地',
        legend: '标记单元格所对应的条件，及其出自哪一份记录',
      },
    },
    costs: {
      heading: '目前能查到的当地公开费用',
      intro:
        '下面这些数都出自具名来源，保留原币种和统计年份。它们是有出处的参考数，不是报价单，点开每一行就能看到原文。',
      none:
        '这里没有已公布的费用数据。上面的付款立场写明了该目的地规则允许支付什么，下面的问题列出了来源无法回答的内容。',
      table: '费用数据',
      tableNone: '未公布',
      columns: { item: '费用条目', figure: '金额', source: '公布来源' },
      asOfYear: '数据年份',
      asOf: '{year} 年数据',
      items: {
        medical: '医疗环节',
        legal: '法律环节',
        recruiting: '招募代孕者',
        carrier: '支付给代孕者',
        total: '整个流程',
      },
      shapes: {
        range: '{a} 至 {b} {c}',
        ceiling: '不超过 {b} {c}',
        floor: '{a} {c}以上',
        single: '{a} {c}',
      },
      currency: { USD: '美元', GBP: '英镑', EUR: '欧元', CAD: '加元', COP: '哥伦比亚比索' },
    },
    content: {
      keepReading: '可以接着看这几篇',
      keepReadingNote: '这几页接着讲同一个决定的下一环。',
      workingList: '把这些落到核对清单里',
      destinationRecords: '这篇提到的国家档案',
      faqHeading: '大家常问的几个问题',
      reviewedBy: '由 {name}（{role}）审阅。',
      reviewedByTeam: '由 {board} 审阅。',
      credential: '公开资历',
    },
    pages: {
      articles: {
        title: '指南',
        titleTag: '代孕指南：法律、费用与流程',
        description: '关于代孕法律、费用、目的地、机构选择、流程与准备的指南，均按同一标准撰写，并附上可开启的来源。',
        intro:
          '每篇只死磕一个真会遇到的卡点：资格、费用、挑机构、走流程，或者孩子出生后的证件，每条结论下面都挂着原始出处。',
        startHeading: '现在卡在哪一步，就从哪块看起',
        startIntro: '不用从头一篇篇往下翻，直接点你眼下最犯愁的那件事。',
        paths: [
          {
            title: '正在算预算和看报价',
            body: '为什么没有靠谱的均价、报价单常漏什么、托管怎么运作，以及退款保证到底兜什么底。',
          },
          {
            title: '还在纠结去哪个国家',
            body: '哪些法律问题会直接一票否决，孩子回国要办哪些证件，以及最容易漏算的时间期限。',
          },
          {
            title: '不知道该信哪家机构或诊所',
            body: '机构、诊所和代孕者本来就是三个分开的选择：资料页不会写什么，第一次移植前必须签清什么。',
          },
          {
            title: '想弄清成功率到底怎么算',
            body: '诊所宣传页上的成功率在数什么、美国那份大样本数据说了什么，以及一次移植没成以后怎么办。',
          },
        ],
        allHeading: '按主题翻全部指南',
        standardsLink: '来源如何核查',
        emptyTitle: '尚无已发布的指南',
        emptyBody: '仅在每一条结论均具备您可查阅的来源之后，指南方发布于此处。',
        emptyAction: '阅读研究标准',
      },
      detail: {
        destinationConditions: '目的地条件',
        destinationConditionsNote: '核对法律实际写了什么。',
      },
      jurisdiction: {
        title: '{name}代孕规则与费用',
        description: '关于{name}代孕的核查记录：法律基础、流程、费用、合同要点，以及亲权如何确定。每一项立场都附上来源与核查日期。',
        heading: '{name}代孕现在什么情况：法律、流程、费用和合同',
        intro: '下面每一条判断都挂着原始出处和上次核对的日期。遇到得看你个人情况才能定的地方，我们会直说，不瞎猜。',
        checked: '立场核查于 {date}',
        insufficient: '关于{name}，目前能查到的公开资料不够支撑把它当成一个稳妥选项。建议把这页当问题清单，真要考虑先找当地有执业资格的律师核实。',
        positions: {
          legalBasis: '法律依据',
          whoMayCommission: '谁能办',
          payment: '能付什么钱',
          parentage: '出生亲权',
        },
        atGlance: {
          basis: '法律基础',
          international: '境外准父母',
          families: '条文写明的家庭',
          cost: '已公布费用',
          noCost: '未公布',
        },
        atGlanceNone: '未写明任何家庭类型',
        timelineTitle: '最近变过什么，哪天变的',
        timelineIntro: '日期跟下面的档案来自同一批来源。哪怕某个法案最后没通过，我们也会记上一笔，省得被网上传言带偏。',
        restsTitle: '这页每一条结论对应的出处',
        citeChecked: '，核查于 {date}',
        openTitle: '这几个问题，公开资料给不了准话，得问当地律师',
        openIntro: '关于{name}，下面这几件事公开文件里没有写死，也是最值得花钱请当地律师书面确认的地方。',
        compareTitle: '手里同时在看几个国家？',
        compareBody: '把几个国家摆一起比才有意义，前提是问同一套问题：谁能办、亲权怎么走、钱怎么付、万一中途有变怎么退。',
        legalFramework: '法律框架',
        openChecklist: '逐条过一遍核查清单',
        compareBoard: '并排对比目的地',
        documentsGuide: '孩子出生后的证件',
        costFiguresLink: '查看全部已公布的费用数据',
        breadcrumb: '目的地',
        relatedTitle: '关于{name}还可以顺手看这几篇',
        relatedIntro: '专门讲{name}以及去那边常撞上的几个问题。',
        legalMap: {
          title: '哪些州或地区明确允许',
          intro: '这个国家不是全国一刀切，去哪个州或地区，规则差别非常大。下面列出的分区跟本页引用的来源完全一致。',
          permittedLabel: '成文法明确允许',
          restrictedLabel: '受限或不可执行',
          prohibitedLabel: '禁止',
          unlegislatedLabel: '无专门立法或判例',
          unlegislatedNote:
            '其余各州与属地，本记录未发现任何专门允许或禁止代孕的成文法或已公布判例。在作出任何计划前，每地仍需单独核查。',
        },
        guide: {
          processHeading: '走下来大概要过这九步',
          processIntro:
            '代孕不是签一次字就完的事，而是九个接力棒。具体顺序看国家，也看用不用供卵供精。想看每一步细拆的，点下面这篇：',
          processLink: '看完整流程拆解',
          processStages: [
            {
              title: '先摸清自己的底牌',
              blurb: '自己的病史、家庭法律身份和预算必须排在最前面，它们直接决定了你能去哪些地方。',
            },
            {
              title: '先定国家，再去挑诊所',
              blurb: '掏钱之前先按法律挑国家，别反过来。具体要查哪几条，法律指南里列得很细。',
            },
            {
              title: '两边都要过筛查',
              blurb: '一边是你的生育评估，一边是代孕者的体检和心理筛查。FIGO 的立场是心理筛查和持续支持不能省。',
            },
            {
              title: '匹配代孕者',
              blurb: '这一步最容易出现“宣传说得很好、实际等很久”的落差。没匹配上怎么退费，一定要写进书面。',
            },
            {
              title: '签合同，把钱放进托管',
              blurb: '治疗前先签白纸黑字，而且合同得把资金怎么管写实。托管账户通常在第一次移植前就得注资。',
            },
            {
              title: '用药和移植',
              blurb: '促排、监测、移植。从这步开始节奏就不归你管了，全听诊所排期和代孕者的生理周期。',
            },
            {
              title: '孕期这九个月',
              blurb: '产检归产科医生，但哪些开支算你的、突发医疗决定听谁的，都该在签合同那会儿就谈妥。',
            },
            {
              title: '孩子出生和亲权',
              blurb: '生下来在产房和之后要办什么，全看当地的亲权路径。具体套在你身上走哪条，只能当地律师拍板。',
            },
            {
              title: '办证件带孩子回家',
              blurb: '出生登记、护照或领事证明，再加上你本国认不认的材料。跨国办这事其实很常见，美国代孕移植里大约三分之一都是境外父母。',
            },
          ],
          contractHeading: '合同到底管多大用',
          contractIntro:
            '开始治疗之前，协议必须落到纸上，并且跟托管资金挂钩，别只靠口头说明。一份靠谱合同至少要写清这些：',
          contractLink: '看法律和合同指南',
          agencyHeading: '挑机构的时候别光听介绍',
          agencyIntro:
            '在一整个流程里，机构的利益默认是不完全跟你站一边的。我们不做机构推荐榜，下面只讲签约前怎么查一家机构靠不靠谱。',
          agencyLink: '看机构核查指南',
          faqHeading: '大家最常问的几个问题',
          faq: [
            {
              q: '代孕在所有地方都合法吗？',
              a: '不。其跨度从明确允许到明令禁止；在联邦制国家，州或省之间亦不相同。每个目的地的法律基础，已在本页顶部列明。',
            },
            {
              q: '其他国家的意向父母能否走这条路径？',
              a: '取决于目的地。上方摘要条中的「境外准父母」一格，说明本记录的来源是否接纳外国委托父母；下方的准入部分，则逐一点名各条规定向哪些家庭开放。',
            },
            {
              q: '亲权何时确定？',
              a: '这是不同体系之间规划差异最大的一点。部分体系在出生时即将意向父母登记在内；另一些则将分娩的女性视为法律上的母亲，直至法院事后转移亲权。哪一种适用于您，唯有该辖区的律师能够作答。',
            },
            {
              q: '价格通常包含哪些内容？',
              a: '一项疗程的报价由若干条目构成，而范围比总额更关键。来源就本目的地公布过的数字，见上方费用表；一份报价通常漏掉什么，完整说明见费用攻略。',
            },
            {
              q: '必须本人亲自前往吗？',
              a: '通常需要，至少某些环节如此。治疗前签字、出庭或前往登记处、领取文件、以及孩子出生后停留，是彼此独立的要求，且多源自诊所惯例与法院，而非法律条文。您能出行几次，往往比费用更早地缩小可选范围。',
            },
            {
              q: '代孕有平均费用吗？',
              a: '不存在适用于所有情况的单一数字。总额取决于目的地、取决于一项疗程包含哪些内容、也取决于一份报价漏掉了什么，因此一个平均数字只会掩盖那些决定方案是否可行的差异。本页按条目的数字与费用攻略，正说明了原因。',
            },
            {
              q: '孩子出生后怎么回国？',
              a: '出生登记、护照或领事文件，以及您的母国为承认这项安排所要求的任何材料。具体步骤因孩子出生地、也因您居住地而异，携子回国的攻略逐步说明了它们。',
            },
          ],
        },
      },
      destinations: {
        title: '代孕目的地',
        titleTag: '代孕目的地：比较法律与费用',
        description: '按资格、出生时的亲权、付款规则、费用范围与到场要求比较代孕目的地，每一条法律立场都附有来源与日期。',
        breadcrumb: '目的地',
        eyebrow: '带出处的各国档案',
        h1: '按你现在的家庭情况，到底哪些国家真能去？',
        lede: '一个国家行不行，通常看四关：法条里有没有你这种家庭、生下来谁算法律父母、手里的预算到底够不够、以及你本人能不能按时飞过去。下面按这四关把八个法律体系摊开给你看。',
        notice: '代孕法律每个国家都不一样，到了联邦制国家还得拆到州和省。而且婚姻状况、基因关系、国籍和常住地是分开查的几道杠。以下内容不算给你的正式法律意见：一个国家允许代孕，不代表你一定符合资格，也不代表回国以后你本国一定认。',
        ctaPick: '直接看各国档案',
        ctaFactors: '先看四道门槛',
        ctaCompare: '并排对比备选国家',
        stats: {
          recorded: '国家档案',
          sourced: '带原始出处的核查项',
          lastCheck: '最近核查',
        },
        picker: {
          heading: '点进具体国家看细节',
          intro: '每个国家一份完整档案：法律依据、公开过的费用数，还有查不到准话、必须问当地律师的遗留问题。',
          count: '{n} 条记录，按地区排列',
          open: '打开档案',
          noCost: '未公布',
          insufficient: '尚未核实完整',
          thinNote: '标着“尚未核实完整”的国家，是目前公开来源还撑不起可用结论：{names}。留在列表里是怕你在别处听过名字，过来找却发现直接消失了。',
          thinJoin: '、',
          costNote: '全部公开费用按花钱项目归类看：',
          costLink: '按项目查看公开费用表',
          emptyTitle: '尚无已核实的内容',
          emptyBody: '每个国家必须先有带日期的一手法律来源才会上架，名单会跟着核查进度慢慢加。',
        },
        factors: {
          heading: '先过这四道筛子，比看几十篇宣传册快得多',
          intro: '按顺序问完下面四个问题，不适合的国家很快就能划掉，而且每一题都能直接拿去问机构或律师。',
          items: [
            {
              q: '当地法条里，真写了你这种家庭吗？',
              a: '一个国家允许代孕，跟你符不符合资格完全是两件事。法条通常会卡婚姻状态、基因关系或者家庭构成。机构口中的“代孕友好国家”，往往避开了最要命的这一问。',
              test: '能直接指给你看法条原文的，才算规矩；只跟你说“我们帮过多少类似家庭”的，那顶多算以往惯例。',
            },
            {
              q: '孩子生下来那一刻，法律认谁当爹妈？',
              a: '有的国家出生证直接写意向父母名字；另一些国家不管合同怎么写，生孩子的女性就是法律母亲，亲权要等出生后去法院一步步转。就这一条差别，决定了你生完孩子是准备回家，还是漫长手续才刚开始。',
              test: '让对方把顺序写清楚：出生当天谁是父母、之后要办什么申请、归谁审、实际要等多久。',
            },
            {
              q: '你手里的预算，在当地到底能兜住哪几块？',
              a: '超预算的地方确实不用多看，但决定能不能落地的往往不是总价，而是范围：套餐包了哪几步、法律允许给代孕者付什么、哪些账单会在套餐外冒出来、中途停了能退多少。',
              test: '两份差了四成的报价，背后做的医疗可能完全一样。先一条条对齐项目，再比总价。',
            },
            {
              q: '需要你本人飞过去的时候，你真能请得出假吗？',
              a: '治疗前签字、出庭、领证件，还有生完在当地等手续，这几件事分别归诊所、登记处和法院管。很多人最后筛掉一个国家，不是因为钱，是因为实在飞不了那么多趟。',
              test: '找每个环节的经办方要一份书面到场时间表，一开始就摊开讲自己能腾出几个时间窗口。',
            },
          ],
        },
        dimensions: {
          heading: '我们核查每个国家时，固定要过这十项',
          paraA: '大多数人一开始做的对比表，都是国家名字后面跟一列价格。可真正决定走不走得通的，全藏在价格后面：出生时写不写你名字、要飞几趟、等周期的时候钱存在谁名下。下面十项就是本站每份国家档案的固定骨架。',
          paraB: '查得到一手出处的就填上，查不到的直接空着，并把没着落的问题列在档案最下面。',
          link: '看我们怎么核查每一条来源',
          items: [
            { q: '当地法律框架', ask: '成文法、法院判例、辅助生殖法，还是各州各省各管各的？' },
            { q: '谁可以申请', ask: '法条具体点名了哪些家庭，要不要和孩子有基因关系。' },
            { q: '国籍和居住要求', ask: '这条路是只给本国公民、常住居民，还是外国父母也能办。' },
            { q: '出生时的法律亲权', ask: '在任何法院裁定出来之前，法律上谁算母亲、谁算父亲。' },
            { q: '出生后要走的手续', ask: '办什么申请、去哪个法院或登记处、实际大概要等多久。' },
            { q: '孩子的国籍和回国证件', ask: '孩子生下来拿什么国籍，最后凭什么证件出境。' },
            { q: '付款规则', ask: '法律允许付什么钱、付给谁、有没有上限、要不要法院批。' },
            { q: '牌照和监管', ask: '哪个部门给诊所发牌照，这张牌照实际管到哪一块。' },
            { q: '本人到场要求', ask: '谁必须本人飞过去、要待多久、卡在哪个阶段。' },
            { q: '来源和核查日期', ask: '以上九条，每一条后面都必须挂一份带日期的原始文件。' },
          ],
        },
        models: {
          heading: '各国管代孕的方式，大致分这三种路数',
          intro: '先弄清一个国家属于哪种路数，很多事就不容易想歪。下面每条要点都直接摘自站里的国家档案。',
          cite: '发布于 {published}，阅读于 {verified}',
          items: [
            {
              name: '生完孩子以后，再去法院转亲权',
              where: '英国，以及任何分娩后须经法院程序的体系',
              plan: '规划绝对不能在孩子出生那天画句号：后面还有申请、开庭，以及一段孩子在法律上还不属于你的等待期。',
              points: [
                '除非取得亲权令，分娩的女性即为法律上的母亲；书面安排不具法律约束力；付款以她的合理开支为限。',
                '支付超过合理开支的部分，必须在作出亲权令之前经家事法院批准；依《1985 年代孕安排法》，为代孕刊登广告或以代孕者身份刊登广告均属违法。',
                '意向父母要等孩子出生之后才向法院申请，法律委员会把这一步通常所需的时间描述为六个月到一年。它的改革建议仍会让安排不具可执行性，而草案法案目前还不是法律。',
              ],
            },
            {
              name: '国家只管怎么付钱，亲权归各省自己定',
              where: '加拿大，以及联邦层面仅规范资金、不规范出生的体系',
              plan: '一个国家进得去、能做，不等于亲权裁定也归全国统一管。报销规定和各省的出生登记规则，得当成两份分开的文件看。',
              points: [
                '依《辅助生育法》第 12(1) 条及据其制定的条例，代孕母亲因该代孕安排发生的开支可以被报销。',
                '监管机构列出的可报销项目包括交通、托育、辅导、律师费、药物、孕妇装、产前课程、分娩、保险，以及孕前与产后期间损失的工作收入；需要保留票据，记录保存六年。',
              ],
            },
            {
              name: '全国没有统一法，全看具体哪个州或省',
              where: '美国，以及任何规则由州、省一级决定的国家',
              plan: '光说去哪个国家几乎说明不了什么，真正管事的是具体的州或省；等孩子生完回国，你本国认不认又是另一套法。',
              points: [
                '各州对代孕是否允许、以及如何监管各有自己的法律；不存在联邦框架。',
                '在我们阅读的这项调查里，21 个州以成文法明确允许妊娠代孕，另有若干州既没有允许也没有禁止的成文法或公开判例。',
                '印第安纳州与内布拉斯加州的妊娠代孕合同不可强制执行且违背公共政策；亚利桑那州居民被禁止订立此类合同。',
              ],
            },
          ],
        },
        questions: {
          heading: '放进候选名单之前，先让对方书面答清这五个问题',
          intro: '要是连这五道题都没人肯白纸黑字回你，这个国家先别急着放进备选名单里比。',
          items: [
            '哪一条规定写明此处谁可以委托，它发表在哪里？',
            '在任何裁定存在之前，出生时的法律母亲和法律父亲分别是谁？',
            '孩子凭哪种旅行文件离开该国，由哪个机关签发？',
            '可以向代孕者支付或报销什么，是否有事项需要法院或监管机构批准？',
            '哪些阶段要求本人到场，若本人无法到场将如何处理？',
          ],
          footnote: '完整清单共七组三十三个问题，每题旁边都留了写回复人和日期的空位。',
          cta: '打开完整清单',
        },
        next: {
          heading: '接着可以往哪边走',
          items: [
            {
              label: '法律与亲权',
              body: '可执行性、出生亲权、资格、付款限制、回国承认，按这个顺序看。',
            },
            { label: '费用指南', body: '预算由哪几块组成、报价单常漏什么，以及钱实际怎么流转。' },
            { label: '研究清单', body: '上面提到的问题全收在一张可以边问边勾、还能下载留底的表里。' },
            { label: '报价对比', body: '把两份方案填进同一组 9 项费用里，一行行看差在哪。' },
          ],
        },
        band: {
          heading: '把手里的备选名单和报价单发过来一起看',
          body: '我们不开法律意见书，也不替任何诊所和机构站台。但你可以把正在纠结的国家和手里的报价发过来，我们帮你把模糊的地方理成可以直接问当地律师的具体问题。',
          enquiry: '约一次免费聊天',
        },
        standard: {
          heading: '每份国家档案里都装了什么',
          items: [
            '法律基础：成文法、法院判决、一部辅助生殖法，还是没有全国统一规则。',
            '谁可以委托，按已核实材料所能达到的范围描述。',
            '每一项立场都附上它出自哪份文件、由谁发布，以及它的阅读日期。',
            '付款规则依照法律允许什么、禁止什么、要求谁批准来撰写，而非依照机构的通常做法。',
            '出生时的亲权与出生之后的亲权，作为两个分开的答案记录。',
            '尚未有结论的问题，包括无法打开或需要登录才能查看的来源。',
            '每一条结论均可对照它自己的原始文件核验：您核对的是一份来源，而不是接受一种说法。',
          ],
        },
        why: {
          heading: '这份国家档案怎么看最省力',
          body: '先看法律依据，再看出生时谁算父母，最后再看费用数字。公开资料里查不到的地方，我们故意留空，不硬编。',
          readTitle: '当地允许，不等于你真能走通',
          readBody: '资格、亲权、归哪个法院管、孩子凭什么证件出境，这是四道分开的坎，哪一道卡住都走不下去。',
          link: '打开《代孕的法律考量》指南',
        },
      },
    },
  },
};

/** The categories, spelled the way each language's listing pages show them. */
export const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  en: { cost: 'Cost', destinations: 'Destinations', agencies: 'Agencies', process: 'Process', preparation: 'Preparation' },
  zh: { cost: '费用', destinations: '目的地', agencies: '机构', process: '流程', preparation: '准备' },
};

/** The traffic-facing topic a piece belongs to on the homepage module (legal / choosing / process /
 * cost / accommodation). Distinct from CATEGORY_LABELS, which is the editorial content type. */
export const TOPIC_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    legal: 'Legal & eligibility',
    choice: 'Agency & selection',
    process: 'Process & planning',
    cost: 'Costs & budget',
    accommodation: 'Accommodation',
  },
  zh: {
    legal: '法律与资格',
    choice: '机构与选择',
    process: '流程与安排',
    cost: '费用与预算',
    accommodation: '住宿',
  },
};

/** One line per topic, shown under the topic name in the homepage module's category index. */
export const TOPIC_BLURBS: Record<Lang, Record<string, string>> = {
  en: {
    legal: 'Who may commission, which family types are admitted, and how parentage is recognised.',
    choice: 'How to vet an agency and a carrier, and what a profile or donor page does not promise.',
    process: 'From matching and treatment to the paperwork after birth: the stages a journey moves through.',
    cost: 'What a quote usually includes, what it leaves out, and how to verify a budget.',
    accommodation: 'Where intended parents stay and what the trip itself involves.',
  },
  zh: {
    legal: '谁可以委托代孕、哪些家庭类型被允许，以及亲子关系如何认定。',
    choice: '如何筛选机构与代孕者，看清档案与供体页没有承诺什么。',
    process: '从匹配、医疗到出生后手续，代孕要经历哪些阶段。',
    cost: '报价通常包含什么、遗漏什么，以及如何核实一笔预算。',
    accommodation: '准父母住在何处，以及行程本身涉及什么。',
  },
};

/** How a legal system arrives at its surrogacy position. */
export const BASIS_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    'mixed-patchwork': 'No single national rule; set region by region',
    'explicit-statute': 'Surrogacy set out in statute',
    'case-law': 'Reached through court decisions',
    'assisted-reproduction-law': 'Inside an assisted-reproduction law',
    'no-specific-statute': 'No dedicated surrogacy statute',
    restricted: 'Permitted with restrictions',
    prohibited: 'Prohibited',
  },
  zh: {
    'mixed-patchwork': '没有全国统一规则，按地区分别规定',
    'explicit-statute': '成文法明确规定代孕',
    'case-law': '通过法院判决确立',
    'assisted-reproduction-law': '规定在辅助生殖法之内',
    'no-specific-statute': '没有专门的代孕立法',
    restricted: '允许，但有条件限制',
    prohibited: '禁止',
  },
};

/** The status of a sub-jurisdiction (a state, province or legal system) on the country page's
 * legality map. Distinct from BASIS_LABELS, which describes the national-level basis. */
export const SUB_STATUS_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    permitted: 'Permitted',
    restricted: 'Restricted',
    prohibited: 'Prohibited',
    unlegislated: 'Not specifically legislated',
  },
  zh: {
    permitted: '允许',
    restricted: '受限',
    prohibited: '禁止',
    unlegislated: '无专门立法',
  },
};

/**
 * Substitutes {tokens} in a dictionary string. Unknown tokens are left as written, so a
 * typo shows itself on the page instead of quietly deleting the sentence around it.
 */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

