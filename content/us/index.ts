import type { MarketContent } from "@/lib/content";
import { flavourPath, pagePath } from "@/lib/routes";
import { LAUNCH_YEAR, NET_QUANTITY, PUMP_VOLUME } from "@/lib/site";

/**
 * US copy (en-US, US spelling). Written for the US only: do not paste text in from another market.
 *
 * HARD RULE: the US sells the fluoride free version only. Nothing in this file may mention,
 * show or link to any other version. The word "fluoride" may only appear inside "fluoride free".
 * `npm run check:claims` fails the build output if that rule is broken.
 *
 * Allowed product claims: "fluoride free with nano-hydroxyapatite", sugar free, SLS free, vegan.
 * Never print a placeholder on the site: leave unknown facts out until they are confirmed.
 */
const m = "us" as const;
const flavorLinks = [
  { href: flavourPath(m, "blue-raspberry"), label: "Blue Raspberry" },
  { href: flavourPath(m, "strawberry-smile"), label: "Strawberry Smile" },
  { href: flavourPath(m, "watermelon-wave"), label: "Watermelon Wave" },
];

const content: MarketContent = {
  ui: {
    announce: `FunSmile arrives in ${LAUNCH_YEAR}.`,
    announceCta: "Get on the early list",
    notify: "Notify me",
    notifyLong: "Notify me when it drops",
    skip: "Skip to main content",
    menuOpen: "Show menu",
    menuClose: "Hide menu",
    footerBlurb: `Fluoride free flavored toothpaste with nano-hydroxyapatite, in a ${PUMP_VOLUME} pump. Coming ${LAUNCH_YEAR}.`,
    footerFlavoursTitle: "Flavors",
    footerLearnTitle: "Read more",
    footerFactsTitle: "Every flavor is",
    footerFacts: ["Fluoride free", "Sugar free", "SLS free", "Vegan"],
    footerLegal: "Pre-launch product. Final packaging may differ from what you see here.",
    backToTop: "Top of page",
    breadcrumbHome: "FunSmile US",
    flavoursLabel: "Flavors",
    factsTitle: "Quick facts",
    faqTitle: "Common questions",
    relatedTitle: "More from FunSmile",
    allFlavours: "Browse all three flavors",
    versionsTitle: "The formula",
    comingBadge: `Arriving ${LAUNCH_YEAR}`,
    packSoon: "Final pack art on the way",
    notFoundTitle: "We couldn't find that page.",
    notFoundBody: "It may have moved or the address may have a typo. Everything starts from the US homepage.",
    notFoundCta: "Go to the US homepage",
    cookieText: "Mind if we use analytics cookies to learn which pages people read?",
    cookieAccept: "Sure",
    cookieDecline: "No, thank you",
  },
  nav: [
    { key: "hub", label: "Hydroxyapatite" },
    { key: "adults", label: "Adults" },
    { key: "kids", label: "Kids" },
    { key: "faq", label: "FAQ" },
  ],
  footerLearn: [
    { key: "hub", label: "Hydroxyapatite toothpaste" },
    { key: "adults", label: "Flavored toothpaste for adults" },
    { key: "nonMint", label: "Toothpaste without mint" },
    { key: "kids", label: "Fluoride free toothpaste for kids" },
    { key: "faq", label: "FAQ" },
  ],
  waitlist: {
    eyebrow: "Early list",
    title: "Want first dibs on FunSmile?",
    sub: "Drop your email and we will tell you the moment it is available in the US.",
    legend: "Which flavor are you most excited about? (optional)",
    emailLabel: "Your email",
    button: "Sign me up",
    sending: "Adding you…",
    doneTitle: "You're in!",
    doneBody: "Watch your inbox. You will hear from us when FunSmile is ready to ship.",
    error: "That didn't go through. Give it another try.",
    consent: "By signing up, you agree to receive emails from Funsmile Limited with launch news, new flavors and deals. You can unsubscribe whenever you like.",
  },
  popup: {
    title: "Tired of minty everything?",
    body: "Leave your email and we will let you know the moment FunSmile reaches the US.",
    close: "Maybe later",
  },
  home: {
    metaTitle: "FunSmile US | Fluoride Free Flavored Toothpaste with Hydroxyapatite",
    metaDescription: `Fluoride free flavored toothpaste with nano-hydroxyapatite: Blue Raspberry, Strawberry Smile and Watermelon Wave. Sugar free, SLS free, vegan. Coming ${LAUNCH_YEAR}.`,
    eyebrow: `Coming to the US in ${LAUNCH_YEAR}`,
    h1: "Fluoride free flavored toothpaste you'll actually look forward to",
    intro:
      "FunSmile is flavored toothpaste for all ages in three fruit flavors: Blue Raspberry, Strawberry Smile and Watermelon Wave. Each one is fluoride free with nano-hydroxyapatite, sugar free, SLS free and vegan.",
    primaryCta: "Notify me when it drops",
    secondaryCta: "See the flavors",
    chips: ["Fluoride free", "Sugar free", "SLS free", "Vegan"],
    flavoursTitle: "Pick your flavor",
    flavoursSub: `Three fruit flavors, one fluoride free formula, all in a ${PUMP_VOLUME} pump.`,
    insideTitle: "Made with nano-hydroxyapatite",
    insideBody: [
      "Our formula is fluoride free with nano-hydroxyapatite at 3%. Hydroxyapatite is a mineral built from calcium and phosphate, and the nano form simply means the particles are very small.",
      "It is also sugar free, SLS free and vegan, in every flavor.",
    ],
    insideCta: "Learn about hydroxyapatite toothpaste",
    pumpTitle: "A pump that stays tidy",
    pumpBody: [`No rolled-up tube, no crusty cap. FunSmile sits upright on the counter and gives you one clean dose per press. Net quantity ${NET_QUANTITY}.`],
    faqs: [
      { q: "Is FunSmile fluoride free?", a: "Yes. FunSmile is fluoride free with nano-hydroxyapatite in all three flavors." },
      { q: "What flavors does FunSmile come in?", a: "Blue Raspberry, Strawberry Smile and Watermelon Wave." },
      {
        q: "When will FunSmile be available in the US?",
        a: `We are aiming for ${LAUNCH_YEAR}. People on the early list get the date before anyone else.`,
      },
    ],
    faqCta: "See all questions",
  },
  versions: {
    "fluoride-free": {
      label: "Fluoride free",
      title: "Fluoride free with nano-hydroxyapatite",
      active: "Nano-hydroxyapatite (3%)",
      blurb: "One formula for every flavor: fluoride free with nano-hydroxyapatite, plus sugar free, SLS free and vegan.",
      points: ["Fluoride free", "Nano-hydroxyapatite (3%)", "Sugar free", "SLS free", "Vegan"],
    },
  },
  flavours: {
    "blue-raspberry": {
      name: "Blue Raspberry",
      short: "Blue Raspberry",
      tagline: "Bright, tart and unapologetically blue.",
      description: "Tart blue raspberry flavor with a sweet edge, for anyone who wants their toothpaste to taste like something.",
      notes: ["Tart blue raspberry", "A little sweet", "No sugar"],
      metaTitle: "Blue Raspberry Fluoride Free Toothpaste",
      metaDescription: `FunSmile Blue Raspberry is a fluoride free flavored toothpaste with nano-hydroxyapatite. Sugar free, SLS free, vegan, in a ${PUMP_VOLUME} pump. Coming to the US in ${LAUNCH_YEAR}.`,
      body: [
        "If you grew up on blue raspberry everything, this one is for you. The flavor leans tart, finishes sweet and looks exactly as blue as it sounds.",
        "The formula is fluoride free with nano-hydroxyapatite. There is no sugar and no SLS in it, and it is vegan.",
      ],
    },
    "strawberry-smile": {
      name: "Strawberry Smile",
      short: "Strawberry",
      tagline: "Sweet strawberry in every pump.",
      description: "A soft, sweet strawberry flavor that makes the morning brush feel a little less like a chore.",
      notes: ["Sweet strawberry", "Soft and mellow", "No sugar"],
      metaTitle: "Strawberry Fluoride Free Toothpaste: Strawberry Smile",
      metaDescription: `FunSmile Strawberry Smile is a strawberry flavored, fluoride free toothpaste with nano-hydroxyapatite. Sugar free, SLS free and vegan. Coming to the US in ${LAUNCH_YEAR}.`,
      body: [
        "Strawberry Smile keeps things mellow. It is the easygoing pick of the three: sweet strawberry, nothing sharp about it.",
        "Under the flavor is a fluoride free formula with nano-hydroxyapatite that is sugar free, SLS free and vegan.",
      ],
    },
    "watermelon-wave": {
      name: "Watermelon Wave",
      short: "Watermelon",
      tagline: "Summer-sweet watermelon, all year.",
      description: "Juicy watermelon flavor with a sunny, laid-back feel, whatever the season.",
      notes: ["Juicy watermelon", "Sunny and light", "No sugar"],
      metaTitle: "Watermelon Fluoride Free Toothpaste: Watermelon Wave",
      metaDescription: `FunSmile Watermelon Wave is a watermelon flavored, fluoride free toothpaste with nano-hydroxyapatite. Sugar free, SLS free and vegan. Coming to the US in ${LAUNCH_YEAR}.`,
      body: [
        "Watermelon Wave tastes like the first slice at a cookout. It is light, juicy and easy to like.",
        "Every pump is fluoride free with nano-hydroxyapatite, and the recipe skips sugar and SLS. It is vegan, too.",
      ],
    },
  },
  flavourPage: {
    factLabels: { version: "Formula", active: "Key ingredient", format: "Package", net: "Net quantity", launch: "US launch", price: "Price" },
    format: `${PUMP_VOLUME} pump`,
    moreTitle: "Try another flavor",
  },
  pages: {
    hub: {
      metaTitle: "Hydroxyapatite Toothpaste in Three Fruit Flavors",
      metaDescription: `FunSmile is a fluoride free hydroxyapatite toothpaste with 3% nano-hydroxyapatite. Blue Raspberry, Strawberry Smile or Watermelon Wave. Sugar free, SLS free, vegan.`,
      eyebrow: "Hydroxyapatite",
      h1: "Hydroxyapatite toothpaste, in flavors worth waking up for",
      intro: "FunSmile is fluoride free with nano-hydroxyapatite. Here is what that ingredient is, how much we use and what else goes into the pump.",
      sections: [
        {
          h2: "Nano-hydroxyapatite, explained",
          body: [
            "Hydroxyapatite is a mineral made of calcium and phosphate. The \"nano\" in nano-hydroxyapatite describes particle size: the mineral is produced as extremely small particles. On a label you might see it shortened to nano-HAp or n-HA.",
          ],
          links: [{ href: "/us/blog/what-is-hydroxyapatite-toothpaste", label: "Hydroxyapatite toothpaste: the longer read" }],
        },
        {
          h2: "How much is in FunSmile?",
          body: ["Each flavor is made with nano-hydroxyapatite at 3% of the finished toothpaste."],
        },
        {
          h2: "The rest of the label",
          bullets: ["Fluoride free", "Sugar free", "SLS free", "Vegan"],
          body: ["The complete ingredient list will be posted here before launch."],
        },
        {
          h2: "Flavors",
          body: [`All three come in a ${PUMP_VOLUME} pump with a net quantity of ${NET_QUANTITY}.`],
          links: flavorLinks,
        },
      ],
      facts: [
        ["Formula", "Fluoride free with nano-hydroxyapatite"],
        ["Nano-hydroxyapatite", "3%"],
        ["Flavors", "Blue Raspberry, Strawberry Smile, Watermelon Wave"],
        ["Package", `${PUMP_VOLUME} pump`],
        ["Net quantity", NET_QUANTITY],
        ["Sugar", "None"],
        ["SLS", "None"],
        ["Vegan", "Yes"],
        ["US launch", String(LAUNCH_YEAR)],
      ],
      faqs: [
        { q: "Is FunSmile hydroxyapatite toothpaste fluoride free?", a: "Yes. FunSmile is fluoride free with nano-hydroxyapatite." },
        {
          q: "What does the \"nano\" in nano-hydroxyapatite mean?",
          a: "It refers to the size of the particles. Nano-hydroxyapatite is hydroxyapatite produced as very small particles.",
        },
        { q: "What percentage of nano-hydroxyapatite is in FunSmile?", a: "3%, in every flavor." },
        { q: "Is it vegan and sugar free?", a: "Yes on both counts, and it is SLS free as well." },
      ],
    },
    adults: {
      metaTitle: "Flavored Toothpaste for Adults (Fluoride Free)",
      metaDescription: `Flavored toothpaste for adults who are over mint. Blue Raspberry, Strawberry Smile and Watermelon Wave, fluoride free with nano-hydroxyapatite, in a ${PUMP_VOLUME} pump.`,
      eyebrow: "Adults",
      h1: "Flavored toothpaste for adults",
      intro: "Mint is fine. It is also not the only option. FunSmile makes fruit flavored toothpaste for all ages, and plenty of adults are happy to hear it.",
      sections: [
        {
          h2: "Fruit flavors are not just for kids",
          body: [
            "Taste is one of the few things about brushing you get to choose. If mint feels harsh, or you are simply tired of it, a fruit flavor is a perfectly grown-up decision.",
          ],
          links: [...flavorLinks, { href: pagePath(m, "nonMint"), label: "Shopping for toothpaste without mint" }],
        },
        {
          h2: "What the formula looks like",
          body: ["FunSmile is fluoride free with nano-hydroxyapatite. It contains no sugar and no SLS, and it is vegan."],
          links: [{ href: pagePath(m, "hub"), label: "More on our hydroxyapatite toothpaste" }],
        },
        {
          h2: "Counter-friendly packaging",
          body: [`The ${PUMP_VOLUME} pump stands upright and delivers one dose per press, so it looks neat next to the sink.`],
        },
      ],
      faqs: [
        { q: "Is flavored toothpaste OK for adults?", a: "FunSmile is made for all ages, adults included." },
        { q: "Is FunSmile fluoride free?", a: "Yes. Every flavor is fluoride free with nano-hydroxyapatite." },
        { q: "Does it have sugar in it?", a: "No. FunSmile is sugar free. It is also SLS free and vegan." },
      ],
    },
    nonMint: {
      metaTitle: "Non-Mint Toothpaste: Fruit Flavors, Fluoride Free",
      metaDescription: `Want toothpaste without the mint flavor? See what to read on the package, then meet FunSmile: blue raspberry, strawberry and watermelon, all fluoride free.`,
      eyebrow: "Non-mint",
      h1: "Non-mint toothpaste that tastes like fruit",
      intro: "Most of the toothpaste aisle is one flavor. FunSmile is for everybody who would rather skip it.",
      sections: [
        {
          h2: "Flavors you can get besides mint",
          body: [
            "Fruit flavors are the easiest to find, with berry, watermelon and orange showing up most. Beyond those there is cinnamon, bubblegum, licorice and toothpaste with no flavor at all.",
            "Cinnamon is worth a caution if you are avoiding mint because it feels hot. It can feel just as strong.",
          ],
        },
        {
          h2: "When \"no mint\" is not so simple",
          body: [
            "A picture of a strawberry does not always mean a strawberry-only taste. Mint is sometimes blended in behind another flavor. Peppermint oil, spearmint oil and menthol are the words to scan for, although an ingredient list may just say \"flavor\" and leave it there. When it does, email the brand.",
          ],
        },
        {
          h2: "What FunSmile tastes like",
          bullets: ["Blue Raspberry: tart, then sweet", "Strawberry Smile: soft and mellow", "Watermelon Wave: light and juicy"],
          links: flavorLinks,
        },
        {
          h2: "And the formula behind it",
          body: ["All three are fluoride free with nano-hydroxyapatite. They are also sugar free, SLS free and vegan, so choosing between them comes down to taste."],
          links: [{ href: pagePath(m, "hub"), label: "See our hydroxyapatite toothpaste" }],
        },
      ],
      faqs: [
        { q: "What can I use if I hate mint toothpaste?", a: `Look for a fruit, cinnamon or unflavored toothpaste. FunSmile arrives in ${LAUNCH_YEAR} with three fruit flavors: Blue Raspberry, Strawberry Smile and Watermelon Wave.` },
        { q: "Are there non-mint toothpastes for grown-ups?", a: "Yes. FunSmile is flavored toothpaste for all ages, so adults do not have to borrow from the kids' shelf." },
        { q: "Is FunSmile non-mint toothpaste fluoride free?", a: "Yes, every flavor is fluoride free with nano-hydroxyapatite." },
      ],
    },
    kids: {
      metaTitle: "Fluoride Free Toothpaste for Kids in Fruit Flavors",
      metaDescription: `Kids' fluoride free toothpaste with nano-hydroxyapatite in Blue Raspberry, Strawberry Smile and Watermelon Wave. Sugar free, SLS free and vegan, in a ${PUMP_VOLUME} pump.`,
      eyebrow: "Kids",
      h1: "Fluoride free toothpaste for kids, in three fruit flavors",
      intro: "FunSmile is a fluoride free toothpaste with nano-hydroxyapatite that comes in flavors kids recognize: blue raspberry, strawberry and watermelon.",
      sections: [
        {
          h2: "Three flavors to choose between",
          body: ["Let them pick. Every flavor uses the same formula, so the only decision is the taste."],
          links: flavorLinks,
        },
        {
          h2: "What parents want to know",
          bullets: ["Fluoride free with nano-hydroxyapatite", "Sugar free", "SLS free", "Vegan"],
          links: [{ href: pagePath(m, "hub"), label: "What is nano-hydroxyapatite?" }],
        },
        {
          h2: "Ages and directions",
          body: ["Age range and directions for use will be posted here before launch and will match the package."],
        },
        {
          h2: "Easy to pump",
          body: ["A single press gives one dose, which keeps things less messy. Kids should brush with a grown-up watching."],
        },
      ],
      faqs: [
        { q: "Is FunSmile kids' toothpaste fluoride free?", a: "Yes. FunSmile is fluoride free with nano-hydroxyapatite." },
        { q: "Is there sugar in FunSmile?", a: "No. All three flavors are sugar free." },
        {
          q: "What age is FunSmile for?",
          a: "Age guidance will be printed on the package. If you are unsure what is right for your child, check with your dentist or pediatrician.",
        },
      ],
    },
    labTests: {
      metaTitle: "Lab Tests",
      metaDescription: "FunSmile lab test reports will be posted on this page.",
      eyebrow: "Lab tests",
      h1: "Lab tests",
      intro: "We will post lab reports for FunSmile here. No reports are available yet.",
      // Add a section (report, lab, date) when a real report exists.
      sections: [],
    },
  },
  faq: {
    metaTitle: "FAQ: Flavors, Hydroxyapatite and US Launch",
    metaDescription:
      "FunSmile US questions answered: the three flavors, the fluoride free formula with nano-hydroxyapatite, the pump and when it launches in the United States.",
    eyebrow: "FAQ",
    h1: "Frequently asked questions",
    intro: "Here is what we can share ahead of the US launch. Missing something? Join the early list and hit reply on our first email.",
    groups: [
      {
        title: "About FunSmile",
        items: [
          { q: "What is FunSmile?", a: `A fruit flavored toothpaste for all ages that comes in a ${PUMP_VOLUME} pump.` },
          { q: "What flavors are available?", a: "Three: Blue Raspberry, Strawberry Smile and Watermelon Wave." },
          { q: "When does it launch in the US?", a: `${LAUNCH_YEAR} is the plan. The early list gets the exact date first.` },
          { q: "Where can I buy FunSmile?", a: "Retail details are coming closer to launch. Early list subscribers will get them by email." },
        ],
      },
      {
        title: "Formula",
        items: [
          { q: "Is FunSmile fluoride free?", a: "Yes. It is fluoride free with nano-hydroxyapatite." },
          {
            q: "What is nano-hydroxyapatite?",
            a: "Hydroxyapatite is a calcium and phosphate mineral. Nano-hydroxyapatite is that mineral in very small particles. FunSmile uses it at 3%.",
          },
          { q: "Is FunSmile sugar free?", a: "Yes, in all three flavors." },
          { q: "What is SLS, and is it in FunSmile?", a: "SLS stands for sodium lauryl sulfate, a common foaming ingredient. FunSmile does not use it." },
          { q: "Is FunSmile vegan?", a: "Yes." },
        ],
      },
      {
        title: "Packaging",
        items: [
          { q: "What size is it?", a: `The pump holds ${PUMP_VOLUME}. The label lists the net quantity as ${NET_QUANTITY}.` },
          { q: "How does the pump work?", a: "Remove the cap and press down once. You get one dose per press." },
        ],
      },
    ],
  },
  blog: {
    metaTitle: "FunSmile US Blog",
    metaDescription: "Articles from FunSmile on flavored toothpaste, fluoride free toothpaste and hydroxyapatite, written for US readers.",
    eyebrow: "Blog",
    h1: "FunSmile US blog",
    intro: "Straightforward articles about flavored toothpaste, going fluoride free and hydroxyapatite.",
    empty: "Our first articles are in the works.",
    readMore: "Keep reading",
    published: "Posted",
    updated: "Last updated",
    backToBlog: "Back to all articles",
  },
};

export default content;
