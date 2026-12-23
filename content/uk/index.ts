import type { MarketContent } from "@/lib/content";
import { flavourPath, pagePath } from "@/lib/routes";
import { LAUNCH_YEAR, NET_QUANTITY, PUMP_VOLUME } from "@/lib/site";

/**
 * UK copy (en-GB, British spelling). Written for the UK only: do not paste any of it into another market.
 *
 * Claims rules (docs/seo/README.md): the only product claims allowed are "1450ppm fluoride",
 * "fluoride free with nano-hydroxyapatite", sugar free, SLS free and vegan.
 * Never print a placeholder on the site: leave unknown facts out until they are confirmed.
 * Still unknown: price, full ingredients list, age and usage guidance, lab reports.
 */
const m = "uk" as const;
const flavourLinks = [
  { href: flavourPath(m, "blue-raspberry"), label: "Blue Raspberry toothpaste" },
  { href: flavourPath(m, "strawberry-smile"), label: "Strawberry Smile toothpaste" },
  { href: flavourPath(m, "watermelon-wave"), label: "Watermelon Wave toothpaste" },
];

const content: MarketContent = {
  ui: {
    announce: `FunSmile launches in ${LAUNCH_YEAR}.`,
    announceCta: "Join the launch list",
    notify: "Get notified",
    notifyLong: "Get notified at launch",
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    footerBlurb: `Flavoured toothpaste in a no-mess ${PUMP_VOLUME} pump. Launching ${LAUNCH_YEAR}.`,
    footerFlavoursTitle: "Flavours",
    footerLearnTitle: "Learn",
    footerFactsTitle: "In every pump",
    footerFacts: ["Sugar free", "SLS free", "Vegan"],
    footerLegal: "Products shown are pre-launch and packaging may change.",
    backToTop: "Back to top",
    breadcrumbHome: "Home",
    flavoursLabel: "Flavours",
    factsTitle: "At a glance",
    faqTitle: "Questions and answers",
    relatedTitle: "Keep exploring",
    allFlavours: "See all flavours",
    versionsTitle: "Two versions",
    comingBadge: `Coming ${LAUNCH_YEAR}`,
    packSoon: "Pack design coming soon",
    notFoundTitle: "That page has wandered off.",
    notFoundBody: "The link may be old, or the page may have moved. The homepage has everything.",
    notFoundCta: "Back to the homepage",
    cookieText: "We would like to use analytics cookies to see which pages are useful. Is that OK?",
    cookieAccept: "Yes, that is fine",
    cookieDecline: "No thanks",
  },
  nav: [
    { key: "hub", label: "Fluoride free" },
    { key: "fluoride", label: "Fluoride" },
    { key: "adults", label: "For adults" },
    { key: "kids", label: "For kids" },
    { key: "faq", label: "FAQ" },
  ],
  footerLearn: [
    { key: "hub", label: "Fluoride free with nano-hydroxyapatite" },
    { key: "fluoride", label: "1450ppm fluoride toothpaste" },
    { key: "adults", label: "Flavoured toothpaste for adults" },
    { key: "nonMint", label: "Non-mint toothpaste" },
    { key: "kids", label: "Flavoured toothpaste for kids" },
    { key: "faq", label: "FAQ" },
  ],
  waitlist: {
    eyebrow: "The launch list",
    title: `Be first to try FunSmile in ${LAUNCH_YEAR}.`,
    sub: "Get the launch date, early access and the odd flavour sneak peek. No spam, just smiles.",
    legend: "Your favourite flavour (optional)",
    emailLabel: "Email address",
    button: "Count me in",
    sending: "Joining…",
    doneTitle: "You're on the list!",
    doneBody: "We'll email you as soon as FunSmile is ready to launch.",
    error: "Something went wrong. Please try again.",
    consent: "By joining, you agree to get emails from Funsmile Limited about our launch, new flavours and offers. Unsubscribe any time.",
    share: "Share it with a mate",
    shareCopied: "Link copied",
  },
  popup: {
    title: "Bored of mint?",
    body: "Be first to hear when FunSmile launches, with early access and flavour sneak peeks.",
    close: "No thanks",
  },
  waitlistPage: {
    metaTitle: "Join the Launch List",
    metaDescription: `Bored of mint? Join the FunSmile launch list for the launch date, early access and flavour sneak peeks. Flavoured toothpaste in a pump, launching ${LAUNCH_YEAR}.`,
    eyebrow: `Launching ${LAUNCH_YEAR}`,
    h1: "Mint is boring. Get on the list.",
    intro: "FunSmile is flavoured toothpaste in a no-mess pump: Blue Raspberry, Strawberry Smile and Watermelon Wave.",
    perks: ["The launch date first", "Early access", "Flavour sneak peeks"],
  },
  home: {
    metaTitle: "FunSmile | Flavoured Toothpaste in a Pump, Launching 2027",
    metaDescription: `Flavoured toothpaste in a ${PUMP_VOLUME} pump: Blue Raspberry, Strawberry Smile and Watermelon Wave. With 1450ppm fluoride, or fluoride free with nano-hydroxyapatite.`,
    eyebrow: `Flavoured toothpaste · Launching ${LAUNCH_YEAR}`,
    h1: "Brushing just got delicious!",
    intro:
      "Meet Blue Raspberry, Strawberry Smile and Watermelon Wave. Seriously tasty flavoured toothpaste with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Sugar free, SLS free and vegan.",
    primaryCta: "Get notified at launch",
    secondaryCta: "Meet the flavours",
    chips: ["Sugar free", "SLS free", "Vegan"],
    flavoursTitle: "Three flavours. Your version.",
    flavoursSub: `Every FunSmile flavour comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite, in our no-mess ${PUMP_VOLUME} pump.`,
    insideTitle: "Fluoride or fluoride free? You choose.",
    insideBody: [
      "Same flavours, same pump, same fun. The only difference is the active ingredient: 1450ppm fluoride, or 3% nano-hydroxyapatite.",
      "Not sure which is right for you or your family? Ask your dentist. Usage and age guidance will be printed on every pack.",
    ],
    insideCta: "Read about the fluoride free version",
    pumpTitle: "Goodbye, squeezed-flat tubes.",
    pumpBody: [`FunSmile comes in a stand-up ${PUMP_VOLUME} pump that looks great by the sink. One press gives a neat, measured amount.`],
    faqs: [
      {
        q: "When does FunSmile launch?",
        a: `FunSmile launches in ${LAUNCH_YEAR}. Join the launch list and you'll be the first to hear the date, and the first to get your hands on a pump.`,
      },
      {
        q: "What's the difference between the fluoride and fluoride free versions?",
        a: "The active ingredient. The fluoride version contains 1450ppm fluoride. The fluoride free version is made with 3% nano-hydroxyapatite instead. Both come in every flavour, and both are sugar free, SLS free and vegan.",
      },
      {
        q: "Which flavours are there?",
        a: "Three to start with: Blue Raspberry, Strawberry Smile and Watermelon Wave. Got an idea for the next one? Tell us when you join the launch list.",
      },
      {
        q: "Who is FunSmile for?",
        a: "Anyone who thinks brushing could be more fun. Age and usage guidance will be printed clearly on every pack, and your dentist is always the right person to ask.",
      },
      {
        q: "Where will I be able to buy it?",
        a: "We'll announce where to buy FunSmile before launch. Launch list members hear first.",
      },
    ],
    faqCta: "Read every question",
  },
  versions: {
    fluoride: {
      label: "Fluoride",
      title: "Fluoride version",
      active: "1450ppm fluoride",
      blurb: "Made with 1450ppm fluoride. Sugar free, SLS free and vegan.",
      points: ["1450ppm fluoride", "Sugar free", "SLS free", "Vegan"],
    },
    "fluoride-free": {
      label: "Fluoride free",
      title: "Fluoride free version",
      active: "3% nano-hydroxyapatite",
      blurb: "Fluoride free with nano-hydroxyapatite (3%). Sugar free, SLS free and vegan.",
      points: ["Fluoride free", "3% nano-hydroxyapatite", "Sugar free", "SLS free", "Vegan"],
    },
  },
  flavours: {
    "blue-raspberry": {
      name: "Blue Raspberry",
      short: "Blue Raspberry",
      tagline: "Tangy, zingy and impossibly blue.",
      description: "A sharp, tangy blue raspberry hit with a zingy finish. Bold flavour for people who think brushing is boring.",
      notes: ["Tangy blue raspberry", "Bold and zingy", "Sugar free"],
      metaTitle: "Blue Raspberry Toothpaste",
      metaDescription: `FunSmile Blue Raspberry toothpaste: tangy blue raspberry flavour in a ${PUMP_VOLUME} pump. Choose 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Launching ${LAUNCH_YEAR}.`,
      body: [
        "Blue Raspberry is the loud one. It is tangy first and sweet second, and it is properly, unmistakably blue.",
        "Like every FunSmile flavour it comes two ways in the UK: with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Both are sugar free, SLS free and vegan.",
      ],
    },
    "strawberry-smile": {
      name: "Strawberry Smile",
      short: "Strawberry",
      tagline: "Sweet strawberry, big grin.",
      description: "Ripe, sweet strawberry flavour that makes the twice-a-day brush something to look forward to.",
      notes: ["Ripe strawberry", "Sweet and fruity", "Sugar free"],
      metaTitle: "Strawberry Toothpaste: Strawberry Smile",
      metaDescription: `FunSmile Strawberry Smile is a strawberry flavoured toothpaste in a ${PUMP_VOLUME} pump. Choose 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Launching ${LAUNCH_YEAR}.`,
      body: [
        "Strawberry Smile is the friendly one: soft, sweet strawberry from the first press of the pump.",
        "Pick the version you prefer. In the UK it comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite, and either way it is sugar free, SLS free and vegan.",
      ],
    },
    "watermelon-wave": {
      name: "Watermelon Wave",
      short: "Watermelon",
      tagline: "Juicy watermelon, fresh off the wave.",
      description: "A splash of juicy watermelon flavour, bright and summery from the first pump to the last.",
      notes: ["Juicy watermelon", "Bright and summery", "Sugar free"],
      metaTitle: "Watermelon Toothpaste: Watermelon Wave",
      metaDescription: `FunSmile Watermelon Wave is a watermelon flavoured toothpaste in a ${PUMP_VOLUME} pump. Choose 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Launching ${LAUNCH_YEAR}.`,
      body: [
        "Watermelon Wave is the summery one. Think juicy watermelon on a hot day, whatever the weather is doing outside the bathroom window.",
        "It comes in both UK versions: 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Both are sugar free, SLS free and vegan.",
      ],
    },
  },
  flavourPage: {
    factLabels: { version: "Versions", active: "Active ingredient", format: "Format", net: "Net quantity", launch: "Launch", price: "Price" },
    format: `${PUMP_VOLUME} pump`,
    moreTitle: "More flavours to love",
  },
  pages: {
    hub: {
      metaTitle: "Fluoride Free Hydroxyapatite Toothpaste in Three Flavours",
      metaDescription: "FunSmile fluoride free toothpaste is made with 3% nano-hydroxyapatite in Blue Raspberry, Strawberry Smile and Watermelon Wave. Sugar free, SLS free and vegan.",
      eyebrow: "Fluoride free",
      h1: "Fluoride free toothpaste with nano-hydroxyapatite",
      intro: `Every FunSmile flavour comes in a fluoride free version made with 3% nano-hydroxyapatite. Same three flavours, same ${PUMP_VOLUME} pump, no fluoride.`,
      sections: [
        {
          h2: "What is nano-hydroxyapatite?",
          body: [
            "Hydroxyapatite is a calcium phosphate mineral. Nano-hydroxyapatite is the same mineral made in very fine particles, which is why you will also see it written as nano-HA or n-HAp on ingredient lists.",
            "FunSmile fluoride free toothpaste contains 3% nano-hydroxyapatite. That figure is the concentration in the finished toothpaste.",
          ],
          links: [{ href: "/blog/what-is-nano-hydroxyapatite-toothpaste", label: "Read the full guide to nano-hydroxyapatite" }],
        },
        {
          h2: "What is in it, and what is not",
          bullets: ["Fluoride free", "3% nano-hydroxyapatite", "Sugar free", "SLS free", "Vegan"],
          body: ["The full ingredients list will be published here before launch."],
        },
        {
          h2: "Three flavours, one pump",
          body: [`The fluoride free version comes in all three FunSmile flavours, each in a ${PUMP_VOLUME} pump (net quantity ${NET_QUANTITY}).`],
          links: flavourLinks,
        },
        {
          h2: "Fluoride free or fluoride?",
          body: [
            "In the UK, FunSmile comes in two versions. If you would rather have fluoride, the fluoride version contains 1450ppm. The flavours and the pump are identical, so the choice is only about the active ingredient.",
            "If you are not sure which suits you or your family, your dentist is the right person to ask.",
          ],
          links: [{ href: pagePath(m, "fluoride"), label: "FunSmile with 1450ppm fluoride" }],
        },
      ],
      facts: [
        ["Version", "Fluoride free"],
        ["Active ingredient", "3% nano-hydroxyapatite"],
        ["Flavours", "Blue Raspberry, Strawberry Smile, Watermelon Wave"],
        ["Format", `${PUMP_VOLUME} pump`],
        ["Net quantity", NET_QUANTITY],
        ["Sugar free", "Yes"],
        ["SLS free", "Yes"],
        ["Vegan", "Yes"],
        ["Launch", String(LAUNCH_YEAR)],
      ],
      faqs: [
        {
          q: "Is the fluoride free version available in every flavour?",
          a: "Yes. Blue Raspberry, Strawberry Smile and Watermelon Wave all come fluoride free with nano-hydroxyapatite.",
        },
        { q: "How much nano-hydroxyapatite does it contain?", a: "FunSmile fluoride free toothpaste contains 3% nano-hydroxyapatite." },
        { q: "Is FunSmile fluoride free toothpaste vegan?", a: "Yes. It is vegan, sugar free and SLS free." },
        {
          q: "When can I buy it?",
          a: `FunSmile launches in ${LAUNCH_YEAR}. Join the launch list and we will email you the date and where to buy.`,
        },
      ],
    },
    fluoride: {
      metaTitle: "1450ppm Fluoride Toothpaste in Three Flavours",
      metaDescription: `FunSmile fluoride toothpaste has 1450ppm fluoride, in Blue Raspberry, Strawberry Smile and Watermelon Wave. Sugar free, SLS free and vegan, in a ${PUMP_VOLUME} pump.`,
      eyebrow: "Fluoride",
      h1: "Flavoured fluoride toothpaste with 1450ppm fluoride",
      intro: `Prefer a fluoride toothpaste? Every FunSmile flavour comes in a version with 1450ppm fluoride, in the same ${PUMP_VOLUME} pump.`,
      sections: [
        {
          h2: "What does 1450ppm mean?",
          body: [
            "ppm stands for parts per million. It is how the amount of fluoride in a toothpaste is written on the pack, so you can compare one tube or pump with another.",
            "FunSmile's fluoride version contains 1450ppm fluoride in all three flavours.",
          ],
        },
        {
          h2: "What else is in it",
          bullets: ["1450ppm fluoride", "Sugar free", "SLS free", "Vegan"],
          body: ["The full ingredients list will be published here before launch."],
        },
        {
          h2: "Pick your flavour",
          body: [`All three flavours come with 1450ppm fluoride, each in a ${PUMP_VOLUME} pump (net quantity ${NET_QUANTITY}).`],
          links: flavourLinks,
        },
        {
          h2: "Would you rather go fluoride free?",
          body: ["FunSmile also comes fluoride free with nano-hydroxyapatite. The flavours are exactly the same."],
          links: [{ href: pagePath(m, "hub"), label: "Fluoride free toothpaste with nano-hydroxyapatite" }],
        },
      ],
      facts: [
        ["Version", "Fluoride"],
        ["Fluoride", "1450ppm"],
        ["Flavours", "Blue Raspberry, Strawberry Smile, Watermelon Wave"],
        ["Format", `${PUMP_VOLUME} pump`],
        ["Net quantity", NET_QUANTITY],
        ["Sugar free", "Yes"],
        ["SLS free", "Yes"],
        ["Vegan", "Yes"],
        ["Launch", String(LAUNCH_YEAR)],
      ],
      faqs: [
        { q: "How much fluoride is in FunSmile?", a: "The fluoride version contains 1450ppm fluoride. The fluoride free version contains none." },
        { q: "Which flavours come with fluoride?", a: "All three: Blue Raspberry, Strawberry Smile and Watermelon Wave." },
        {
          q: "Is the fluoride version right for my child?",
          a: "Age and usage guidance will be printed on every pack. Your dentist can tell you which fluoride level is right for your child's age.",
        },
      ],
    },
    adults: {
      metaTitle: "Flavoured Toothpaste for Adults",
      metaDescription: `Flavoured toothpaste for adults who are bored of mint: Blue Raspberry, Strawberry Smile and Watermelon Wave in a ${PUMP_VOLUME} pump. 1450ppm fluoride or fluoride free.`,
      eyebrow: "For adults",
      h1: "Flavoured toothpaste for adults",
      intro:
        "Not everyone wants mint twice a day. FunSmile is flavoured toothpaste for all ages, grown-ups very much included: Blue Raspberry, Strawberry Smile and Watermelon Wave.",
      sections: [
        {
          h2: "Why adults pick a flavoured toothpaste",
          body: [
            "Some people simply do not get on with mint. Others want something that makes two minutes at the sink feel less like a chore. Flavour is a personal thing, and there is no rule that says fruit flavours are only for children.",
          ],
          links: [{ href: pagePath(m, "nonMint"), label: "Our guide to non-mint toothpaste" }],
        },
        {
          h2: "Two versions to choose from",
          body: [
            "Each flavour comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Both versions are sugar free, SLS free and vegan.",
          ],
          links: [
            { href: pagePath(m, "fluoride"), label: "The 1450ppm fluoride version" },
            { href: pagePath(m, "hub"), label: "The fluoride free version" },
          ],
        },
        {
          h2: "A pump, not a tube",
          body: [`FunSmile comes in a stand-up ${PUMP_VOLUME} pump. One press gives a measured amount, and there is no cap to lose or tube to roll up.`],
        },
        { h2: "Choose a flavour", links: flavourLinks },
      ],
      faqs: [
        {
          q: "Can adults use flavoured toothpaste?",
          a: "Yes. FunSmile is flavoured toothpaste for all ages, and adults are exactly who the fluoride and fluoride free versions are made for.",
        },
        {
          q: "Does FunSmile contain fluoride?",
          a: "You choose. One version contains 1450ppm fluoride. The other is fluoride free with nano-hydroxyapatite.",
        },
        { q: "Is FunSmile sugar free?", a: "Yes. Every flavour and both versions are sugar free. They are also SLS free and vegan." },
      ],
    },
    nonMint: {
      metaTitle: "Non-Mint Toothpaste in Three Fruit Flavours",
      metaDescription: `Looking for a non-mint toothpaste? What to check on the label, and how FunSmile does it: Blue Raspberry, Strawberry Smile and Watermelon Wave in a ${PUMP_VOLUME} pump.`,
      eyebrow: "Non-mint",
      h1: "Non-mint toothpaste, for people who are done with mint",
      intro: "If mint feels too strong, too cold or just boring, you can pick another flavour. Here is what to look for on the shelf, and what we are making instead.",
      sections: [
        {
          h2: "What counts as a non-mint toothpaste?",
          body: [
            "It is a toothpaste where the main flavour is something other than peppermint or spearmint. Fruit is the usual alternative, and you will also find cinnamon, aniseed, plain and unflavoured pastes.",
            "Non-mint describes the taste, nothing more. Two non-mint toothpastes can be completely different underneath, so the rest of the label still matters.",
          ],
        },
        {
          h2: "How to check a toothpaste before you buy it",
          body: [
            "The name on the front is not the whole story. Some fruit toothpastes are a fruit and mint mix, and some use a cooling ingredient that feels like mint even when it does not taste like it.",
          ],
          bullets: ["Read the full flavour name", "Look for menthol or mint oils", "Check for fluoride, and how much", "Check the age guidance"],
        },
        {
          h2: "Three flavours, and none of them are mint",
          body: [`FunSmile comes in Blue Raspberry, Strawberry Smile and Watermelon Wave, each in a ${PUMP_VOLUME} pump. Blue Raspberry is the tangy one, Strawberry is soft and sweet, and Watermelon is light and summery.`],
          links: flavourLinks,
        },
        {
          h2: "Non-mint toothpaste with fluoride, or without",
          body: [
            "Changing the flavour does not have to change anything else. In the UK every FunSmile flavour comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Your dentist can help you decide between them.",
          ],
          links: [
            { href: pagePath(m, "fluoride"), label: "Flavoured toothpaste with fluoride" },
            { href: pagePath(m, "hub"), label: "Flavoured toothpaste without fluoride" },
          ],
        },
      ],
      faqs: [
        { q: "Can you get toothpaste that is not mint?", a: `Yes. Fruit flavours are the most common alternative. FunSmile launches in ${LAUNCH_YEAR} in Blue Raspberry, Strawberry Smile and Watermelon Wave.` },
        { q: "Does non-mint toothpaste come with fluoride?", a: "Some do and some do not, so check the pack. FunSmile comes both ways in the UK: with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite." },
        { q: "Is non-mint toothpaste only for children?", a: "No. Plenty of children's toothpaste is fruit flavoured, but adults can choose a fruit flavour too. Check that the pack is meant for your age group." },
      ],
    },
    kids: {
      metaTitle: "Flavoured Toothpaste for Kids",
      metaDescription: `Kids' flavoured toothpaste in Blue Raspberry, Strawberry Smile and Watermelon Wave. Sugar free, SLS free and vegan, in an easy ${PUMP_VOLUME} pump. Fluoride or fluoride free.`,
      eyebrow: "For kids",
      h1: "Flavoured toothpaste for kids",
      intro: `Blue Raspberry, Strawberry Smile and Watermelon Wave: three fruity flavours in a ${PUMP_VOLUME} pump that is easy to press.`,
      sections: [
        {
          h2: "Flavours made to be fun",
          body: ["FunSmile swaps mint for fruit. All three flavours are sugar free, so the sweetness is in the taste and not in the ingredients list."],
          links: flavourLinks,
        },
        {
          h2: "Two versions for parents to choose from",
          body: [
            "Every flavour comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Which one suits your child depends on their age and on your dentist's advice, so do ask.",
          ],
          links: [
            { href: pagePath(m, "fluoride"), label: "About the 1450ppm fluoride version" },
            { href: pagePath(m, "hub"), label: "About the fluoride free version" },
          ],
        },
        {
          h2: "Age guidance",
          body: ["Age and usage guidance for each version will be added here before launch, exactly as it appears on the pack."],
        },
        {
          h2: "A pump instead of a tube",
          body: ["One press gives a measured amount, and the pump stands up on its own by the sink. Children should always be supervised while they brush."],
        },
      ],
      faqs: [
        { q: "Is FunSmile sugar free?", a: "Yes. Every flavour is sugar free, SLS free and vegan." },
        {
          q: "Which version should I choose for my child?",
          a: "FunSmile comes with 1450ppm fluoride, or fluoride free with nano-hydroxyapatite. Your dentist can tell you which is right for your child's age.",
        },
        { q: "Which flavours are there?", a: "Blue Raspberry, Strawberry Smile and Watermelon Wave." },
      ],
    },
    labTests: {
      metaTitle: "Lab Tests",
      metaDescription: "Lab test reports for FunSmile toothpaste will be published here.",
      eyebrow: "Lab tests",
      h1: "Lab tests",
      intro: "Lab reports for each FunSmile version will be published on this page. Nothing has been published yet.",
      // Add one section per version (report, laboratory, date) when real reports exist.
      sections: [],
    },
  },
  faq: {
    metaTitle: "FAQ: Flavours, Fluoride and Fluoride Free",
    metaDescription:
      "Answers about FunSmile flavoured toothpaste: the three flavours, the 1450ppm fluoride and fluoride free versions, nano-hydroxyapatite, the pump and the launch.",
    eyebrow: "FAQ",
    h1: "Questions? Ask away.",
    intro: "Everything we can tell you about FunSmile before launch. If your question is not here, join the launch list and reply to the first email.",
    groups: [
      {
        title: "The basics",
        items: [
          { q: "What is FunSmile?", a: `FunSmile is flavoured toothpaste for all ages in a ${PUMP_VOLUME} pump. It comes in three flavours and two versions.` },
          { q: "Which flavours are there?", a: "Blue Raspberry, Strawberry Smile and Watermelon Wave." },
          { q: "When does FunSmile launch?", a: `In ${LAUNCH_YEAR}. Launch list members will be the first to hear the exact date.` },
          { q: "Where will I be able to buy it?", a: "We will announce where to buy FunSmile before launch. Launch list members hear first." },
        ],
      },
      {
        title: "Versions and ingredients",
        items: [
          {
            q: "What is the difference between the two versions?",
            a: "The active ingredient. One version contains 1450ppm fluoride. The other is fluoride free with 3% nano-hydroxyapatite. The flavours and the pump are the same.",
          },
          {
            q: "What is nano-hydroxyapatite?",
            a: "Hydroxyapatite is a calcium phosphate mineral. Nano-hydroxyapatite is that mineral in very fine particles. It is the active ingredient in the FunSmile fluoride free version, at 3%.",
          },
          { q: "How much fluoride is in the fluoride version?", a: "1450ppm fluoride." },
          { q: "Is FunSmile sugar free?", a: "Yes. Every flavour and both versions are sugar free." },
          {
            q: "What does SLS free mean?",
            a: "SLS is sodium lauryl sulphate, a foaming agent used in many toothpastes. FunSmile is made without it.",
          },
          { q: "Is FunSmile vegan?", a: "Yes. Both versions are vegan." },
        ],
      },
      {
        title: "The pump",
        items: [
          { q: "How big is the pump?", a: `It is a ${PUMP_VOLUME} pump. The net quantity printed on the pack is ${NET_QUANTITY}.` },
          { q: "How do I use it?", a: "Take off the clear cap, press the pump once for a measured amount, then brush as usual." },
        ],
      },
    ],
  },
  blog: {
    metaTitle: "The FunSmile Blog",
    metaDescription: "Guides and explainers from FunSmile on flavoured toothpaste, fluoride free toothpaste and nano-hydroxyapatite.",
    eyebrow: "Blog",
    h1: "The FunSmile blog",
    intro: "Plain-English guides to flavoured toothpaste, fluoride, fluoride free toothpaste and nano-hydroxyapatite.",
    empty: "The first posts are on their way.",
    readMore: "Read the post",
    published: "Published",
    updated: "Updated",
    backToBlog: "All posts",
  },
};

export default content;
