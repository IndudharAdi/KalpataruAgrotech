// ============================================================
//  ALL WEBSITE TEXT LIVES HERE.
//  Edit the words, then run:  node build.mjs
//  Strings may contain simple HTML (<p>, <strong>, <a>).
//  Anything in [SQUARE BRACKETS] is a placeholder to fill in.
// ============================================================

// Kannada is reviewed and switched on. Set to false to hide the switch and the kn/ pages from search.
// While false: the language switch is hidden, no hreflang links, and kn/ pages are noindex.
export const showKannada = true;

export const site = {
  name: "Kalpataru Agrotech",
  url: "https://kalpataruagrotech.in",
  madeIn: "Made in Challakere, Karnataka",
  phone: "", // no phone number yet. Add one (e.g. "+91 XXXXX XXXXX") and it appears in the footer and Contact page.
  email: "kat@kalpataruagrotech.in",
  whatsapp: "", // add digits only, e.g. "91XXXXXXXXXX", to show the WhatsApp link
  address: [
    "Near City Hospital, Shanthi Nagar",
    "Challakere – 577522",
    "Chitradurga district, Karnataka, India",
  ],
  mapQuery: "Shanthi Nagar, Challakere, Karnataka 577522",
  nav: {
    home: "Home",
    problem: "The problem",
    how: "How SafeDays works",
    who: "Who it is for",
    about: "About us",
    contact: "Contact",
  },
  cta: "Become a pilot partner",
  skip: "Skip to content",
  langBanner: "",
  heroAlt: "Tall maize plants with tassels against a blue sky",
  logoAlt: "Kalpataru Agrotech",
  // Hero photo credit (CC BY-SA 4.0 requires a visible credit).
  credit: 'Hero photo: <a href="https://commons.wikimedia.org/wiki/File:Maize_Field.jpg">Kulspedia</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons.',
  labels: { tel: "Tel", email: "Email" },
  footer: {
    blurb: "Early warning for stored maize. SafeDays is in development. It shows risk. It does not certify grain as safe.",
    explore: "Pages",
    visit: "Email or visit us",
    noTracking: "This site uses no cookies and no tracking.",
  },
};

export const photos = {
  meter: { label: "a moisture meter being used on a handful of maize", caption: "Illustration: the moisture meter most buyers already use at intake.", ratio: "560 / 1000",
    src: "assets/moisture-meter-in-hand.svg", w: 560, h: 1000, alt: "Drawing of a hand holding a digital moisture meter. The hopper on top is full of yellow maize kernels, and the meter has a small screen and a keypad." },
  cobsDrying: { label: "maize cobs drying", caption: "Maize cobs drying after harvest. <span class=\"credit\">Photo: DPTC India, Pexels</span>", ratio: "4 / 3",
    src: "assets/maize-cobs-drying.jpg", w: 1200, h: 900, alt: "A wide spread of yellow maize cobs drying in the sun on the ground, with jute sacks at the top corner" },
  cobsMarket: { label: "dried maize cobs", caption: "Dried maize cobs ready for sale. <span class=\"credit\">Photo: masudar, Pexels</span>", ratio: "3 / 2",
    src: "assets/maize-cobs-market.jpg", w: 1200, h: 800, alt: "A large heap of dried orange maize cobs with some husks still attached" },
  godown: { label: "inside a maize godown", caption: "Illustration: inside a godown. Damp corners and roof leaks are where trouble starts.", ratio: "4 / 3",
    src: "assets/godown-inside.svg", w: 800, h: 600, alt: "Drawing of the inside of a godown: stacked maize sacks on a pallet under a sloped roof, and an open door letting in light" },
  mill: { label: "a poultry feed mill", caption: "Illustration: a feed mill. One bad lot can spoil a whole batch of feed.", ratio: "4 / 3",
    src: "assets/feed-mill.svg", w: 800, h: 600, alt: "Drawing of a feed mill: two grain silos, a conveyor into the mill building, and sacks and a heap of maize in front" },
  trader: { label: "a maize trader at the APMC yard", caption: "Illustration: at the APMC yard, grain changes hands quickly.", ratio: "4 / 3",
    src: "assets/apmc-yard.svg", w: 800, h: 600, alt: "Drawing of a market yard: heaps of maize on tarpaulins, a platform scale with a sack on it, and an open-sided shed with stacked sacks" },
  fpo: { label: "farmers at an FPO collection point", caption: "Illustration: an FPO collection point after harvest.", ratio: "4 / 3",
    src: "assets/fpo-collection-point.svg", w: 800, h: 600, alt: "Drawing of an FPO collection point: a roofed shed with stacked sacks, a platform scale with a sack on it, and a heap of maize with a shovel" },
  town: { label: "Challakere town or maize fields nearby", caption: "Illustration: maize fields.", ratio: "3 / 2",
    src: "assets/maize-fields.svg", w: 900, h: 600, alt: "Drawing of rows of maize plants with cobs, running to a distant water tank under a low sun" },
  founderA: { label: "Gurunath B. N.", caption: "", ratio: "3 / 4", src: "assets/founder-gurunath.jpg", w: 720, h: 960, alt: "Portrait of Gurunath B. N., founder of Kalpataru Agrotech" },
  founderB: { label: "Arjun A. B.", caption: "", ratio: "3 / 4", src: "assets/founder-arjun.jpg", w: 720, h: 960, alt: "Portrait of Arjun A. B., founder of Kalpataru Agrotech" },
};

export const pages = {
  home: {
    title: "Kalpataru Agrotech, Challakere | Early warning for stored maize",
    description: "SafeDays warns maize buyers early when stored grain is at risk of aflatoxin. Built in Challakere, Karnataka. Now looking for pilot partners.",
    eyebrow: "Kalpataru Agrotech · Challakere, Karnataka",
    h1: "Stored maize can turn toxic, and nobody can see it happen.",
    lede: "Aflatoxin is a mould poison. It grows in grain that looks fine. We are building SafeDays, an app that tells you early which batches are at risk, so you can test the right ones first.",
    secondary: "See how it works",
    status: "SafeDays is still being built. We are looking for pilot partners.",

    problem: {
      h2: "The grain looks fine. The risk is already growing.",
      body: `<p>A truck of maize passes the moisture meter at intake. It goes into the godown. Weeks later, a lab test comes back bad, or a feed customer rejects the lot.</p>
<p>By then the damage is done. The whole stack may be in doubt, and nobody knows which bags were the problem.</p>
<p>The poison is invisible. The warning has to come earlier.</p>`,
      link: "Read more about the problem",
    },

    band: { h2: "One screen. Three answers.", intro: "For every batch of maize, SafeDays shows:" },
    shows: [
      { t: "Safe days left", d: "An estimate of how many more days this batch can be stored before the risk becomes high.", k: "g" },
      { t: "A colour signal", d: "Green, yellow or red, with the word written beside it. Easy to read across a godown.", k: "y" },
      { t: "Which to test first", d: "Your lab budget is limited. The app puts the riskiest batches at the top of the list.", k: "r" },
    ],
    honest: {
      h2: "What SafeDays is not",
      body: `<p>SafeDays shows risk. It does not certify any grain as safe. A laboratory test still decides.</p>
<p>What the app does is tell you <em>where to look first</em>, and how soon.</p>`,
    },
    cta: {
      h2: "Help us test it on real stock.",
      body: "We are looking for feed mills, maize traders and warehouses willing to try SafeDays on a few batches. We also welcome research partners.",
    },
  },

  problem: {
    title: "The problem: aflatoxin in stored maize | Kalpataru Agrotech",
    description: "Aflatoxin is an invisible poison that grows in stored maize. Why a moisture check at intake is not enough, explained simply for traders and feed mills.",
    eyebrow: "The problem",
    h1: "Aflatoxin: a poison you cannot see in your own grain.",
    lede: "If you buy, store or feed maize, this is the risk that can turn a good lot into a loss.",
    s1: {
      h2: "What it is",
      body: `<p>Aflatoxin is a poison made by a mould that grows on grain. The mould likes warmth and damp. Maize in storage gives it both.</p>
<p>You cannot see aflatoxin. You cannot smell it. Grain can look clean and bright and still carry it. Only a test can tell: a laboratory test or a rapid test kit.</p>
<p>Heat does not remove it. Drying the grain later does not remove it either.</p>`,
    },
    s2: {
      h2: "Why it matters to your business",
      items: [
        ["Feed mills", "Contaminated maize ends up in poultry feed. Birds fall sick or grow badly. Your customers blame you."],
        ["Traders", "A lot gets rejected at the gate. You carry the loss and the transport cost back."],
        ["Warehouses", "One bad corner can put the whole stack in doubt, and your name with it."],
      ],
    },
    s3: {
      h2: "Why a moisture check at intake is not enough",
      intro: "The moisture meter is useful. We use it too. But it only tells you one thing, at one moment.",
      points: [
        ["It is a snapshot.", "A reading of today says nothing about next month. Grain that was dry at intake can take up damp later."],
        ["Storage changes things.", "A roof leak, a wet floor, a humid week, or cool nights after a hot day can all raise moisture inside a stack."],
        ["Every batch has a history.", "Where it was grown, when it was harvested and how it was dried all change the risk. The meter does not know any of that."],
        ["Testing everything is too costly.", "Most buyers cannot test every batch, every week. So the question is which batch to test first."],
      ],
    },
    s4: {
      h2: "So what is missing?",
      body: `<p>A way to see <strong>time</strong>. How long has this batch been sitting, in these conditions, with this starting point?</p>
<p>That is the gap SafeDays tries to fill.</p>`,
      cta: "See how SafeDays works",
    },
  },

  how: {
    title: "How SafeDays works | Kalpataru Agrotech",
    description: "SafeDays uses the moisture reading, harvest and storage dates, and local weather to estimate risk for each batch of maize. No extra machines needed.",
    eyebrow: "How SafeDays works",
    h1: "Four steps. No new machines.",
    lede: "Your staff already weigh the maize and read the moisture. SafeDays asks for a few more details at the same time.",
    steps: [
      { t: "Enter the intake details", d: "Where the maize came from, the harvest date, the moisture reading from the meter you already use, and the day it went into storage." },
      { t: "SafeDays adds local weather", d: "Warm, humid weeks raise the risk, so SafeDays brings in weather data for your area every day." },
      { t: "It estimates the risk", d: "Using known science on how this mould grows, plus a model that learns from real laboratory results, it estimates how many safe days each batch has left." },
      { t: "Read the signal", d: "You see the safe days left, a green, yellow or red signal, and which batches to send for testing first." },
    ],
    screen: {
      h2: "A sample screen",
      caption: "Illustration only. The batch names and numbers are made up to show the layout, not real data.",
      lot: "Lot", days: "safe days", sub: "Batches, riskiest first", sample: "Sample entries", sR: "Test first", sY: "Watch", sG: "OK for now",
      aria: "Drawing of a phone screen listing four batches of maize. Each row shows a batch name, safe days left, and a signal written as OK, Watch or Test first.",
    },
    limits: {
      h2: "What it cannot do",
      body: `<p>SafeDays gives an <strong>estimate of risk</strong>. It does not say grain is safe. It does not replace a laboratory test.</p>
<p>It helps you choose which batches to test, and when. Testing still decides.</p>`,
    },
    more: {
      h2: "Need a test as well?",
      body: `<p>We can help you get samples tested through partner laboratories. We also give advice on storing grain safely.</p>`,
    },
    stage: "SafeDays is in development. This page describes what we are building, not a finished product.",
  },

  who: {
    title: "Who SafeDays is for | Kalpataru Agrotech",
    description: "SafeDays is being built first for poultry feed mills, then maize traders, warehouses and FPOs. Fewer rejections, fewer losses, smarter testing.",
    eyebrow: "Who it is for",
    h1: "Built first for the people who buy and store maize.",
    lede: "We are starting with poultry feed mills. Traders, warehouses and FPOs come next.",
    groups: [
      {
        t: "Poultry feed mills",
        photo: "mill",
        body: `<p>You need clean maize every day. One bad lot can spoil a mix of feed, and the complaint reaches you from the poultry farmer.</p>
<p>SafeDays shows which stored batches are getting riskier, so you test those first and decide what goes into the mill.</p>`,
        first: "First partner group",
      },
      {
        t: "Maize traders",
        photo: "trader",
        body: `<p>You buy fast and sell fast. A rejection at the buyer's gate costs you the price, the transport and sometimes the customer.</p>
<p>SafeDays helps you see which lots to sell soon and which to check before they leave.</p>`,
      },
      {
        t: "Warehouses",
        photo: "godown",
        body: `<p>Other people's grain sits in your godown. If it spoils, the argument comes to your door.</p>
<p>SafeDays keeps a record for each batch, from the day it came in, and shows which stacks need attention.</p>`,
      },
      {
        t: "Farmer producer organisations (FPOs)",
        photo: "fpo",
        body: `<p>You collect from many farmers and sell together. Testing every lot costs money you would rather not spend.</p>
<p>SafeDays helps you spend the testing budget where the risk is highest, and to show buyers that you track your grain.</p>`,
      },
    ],
    note: "Not sure which group you are in? Email us anyway.",
  },

  about: {
    title: "About Kalpataru Agrotech | Challakere, Karnataka",
    description: "Kalpataru Agrotech is a small agri-tech firm in Challakere, central Karnataka, close to Davanagere, one of the state's major maize markets. We are building SafeDays and looking for pilot and research partners.",
    eyebrow: "About us",
    h1: "A small team, close to maize country.",
    who: {
      h2: "Who we are",
      body: `<p>Kalpataru Agrotech is a small agri-tech firm based in Challakere, Chitradurga district, Karnataka.</p>
<p>We are building SafeDays, an early-warning app for aflatoxin risk in stored maize. We also help with aflatoxin testing through partner laboratories, and advise on safe grain storage.</p>`,
    },
    why: {
      h2: "Why Challakere",
      body: `<p>Challakere sits in central Karnataka, where maize is one of the main crops, alongside groundnut. Davanagere, next door, is one of the state's major maize markets.</p>
<p>Being here means we can build SafeDays alongside the farmers, traders, feed mills and warehouses who handle stored maize every day, and test it with them.</p>`,
    },
    stage: {
      h2: "Where we are now",
      body: `<p>SafeDays is <strong>in development</strong> and not yet available for sale. We are looking for <strong>pilot partners</strong> (feed mills, traders and warehouses) and <strong>research partners</strong> to test it with us.</p>`,
    },
    next: {
      h2: "What we are working on next",
      items: [
        "Testing SafeDays on real maize batches with our first pilot partners.",
        "Comparing its warnings with laboratory test results, so we know where it is right and where it needs work.",
        "Keeping the app simple enough for intake staff to use in about a minute.",
        "Kannada versions of the app and this website.",
      ],
    },
    founders: {
      h2: "The founders",
      people: [
        { n: "Gurunath B. N.", role: "Co-founder and Partner", d: "Gurunath runs businesses in land development, hospitality and FMCG distribution, and owns agricultural land. At Kalpataru Agrotech he leads the business side: partnerships, operations and local networks.", photo: "founderA" },
        { n: "Arjun A. B.", role: "Co-founder and Partner", d: "Arjun holds a Bachelor of Business Administration and a Diploma in Electronics and Communication, and works as a designer. He previously worked in defence aerospace and technology, and leads product design and technology for SafeDays.", photo: "founderB" },
      ],
    },
  },

  contact: {
    title: "Become a pilot partner | Contact Kalpataru Agrotech",
    description: "Contact Kalpataru Agrotech in Challakere to become a SafeDays pilot partner. Feed mills, maize traders, warehouses, FPOs and researchers are welcome.",
    eyebrow: "Contact",
    h1: "Become a pilot partner.",
    lede: "We want to try SafeDays on real maize with a few partners. You give us a few batches and honest feedback. We give you our time and the early warning.",
    asks: {
      h2: "What a pilot means",
      items: [
        "With your permission, you share past maize intake and test records with us. We keep them confidential.",
        "You use SafeDays on a small number of batches at intake.",
        "You keep testing as you do now. We compare the app's estimate with the lab result.",
        "You tell us what is confusing or slow.",
      ],
      note: "There is nothing to install on your machines. A smartphone is enough.",
    },
    email: {
      h2: "Email us",
      body: "Send us a short email with your name, type of business, town and phone number. We will write or call back.",
      button: "Send an email",
      subject: "Pilot partner enquiry",
    },
    find: {
      h2: "Find us", whatsapp: "Message us on WhatsApp", call: "Call", mail: "Email", map: "Map of our location in Challakere",
      callBtn: "Call", whatsappBtn: "WhatsApp us",
      showMap: "Show map", openMap: "Open in Google Maps",
      mapNote: "The map loads from Google only when you tap. Google may set cookies when it does.",
    },
  },
};

// The "page not found" page (English only).
export const notFound = {
  title: "Page not found | Kalpataru Agrotech",
  description: "This page does not exist.",
  eyebrow: "Page not found",
  h1: "We could not find that page.",
  body: "The link may be old or mistyped. You can go back to the home page, or email us and we will help.",
  home: "Go to the home page",
};
