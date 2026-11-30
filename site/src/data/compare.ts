// Facts for the comparison pages. Every competitor fact comes from the source
// listed with it. When you re-check a page, update CHECKED and the facts together.
export const CHECKED = '30 November 2026';
export const CHECKED_ISO = '2026-11-30';
export const CONTACT = 'hello@rectocrm.com';
export const APP = 'https://app.rectocrm.com';

export interface Source {
  label: string;
  url: string;
}

export interface Facts {
  name: string;
  pricingModel: string;
  priceFor5: string;
  freePlan: string;
  trial: string;
  contract: string;
  emailSync: string;
  cvParsing: string;
  jobPosting: string;
  mobileApp: string;
  openApi: string;
  ai: string;
}

export interface Point {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Competitor {
  slug: string;
  facts: Facts;
  sources: Source[];
  // One line on what it is, used in lists.
  oneLiner: string;
  // Used on the alternatives pages.
  bestFor: string;
  watchOut: string;
  // Used on the vs page. Competitors without a vs page leave this out.
  vs?: {
    title: string;
    description: string;
    verdict: string;
    chooseThem: string[];
    chooseUs: string[];
    theyBetter: Point[];
    weBetter: Point[];
    faqs: Faq[];
  };
}

export const RECTO: Facts = {
  name: 'RectoCRM',
  pricingModel: 'Flat price per agency',
  priceFor5: '£49 a month (Pro, up to 5 users)',
  freePlan: 'Yes: 1 user, 25 candidates, 3 open jobs',
  trial: 'Not needed: start on the Free plan',
  contract: 'Monthly, cancel any time',
  emailSync: 'No',
  cvParsing: 'No. CVs (PDF and Word) are stored on the candidate record',
  jobPosting: 'No',
  mobileApp: 'No app. Runs in your web browser',
  openApi: 'No',
  ai: 'No',
};

export const ROWS: { key: keyof Facts; label: string }[] = [
  { key: 'pricingModel', label: 'Pricing model' },
  { key: 'priceFor5', label: 'List price for 5 users' },
  { key: 'freePlan', label: 'Free plan' },
  { key: 'trial', label: 'Free trial' },
  { key: 'contract', label: 'Contract and billing' },
  { key: 'emailSync', label: 'Email and calendar sync' },
  { key: 'cvParsing', label: 'CV parsing' },
  { key: 'jobPosting', label: 'Job board posting' },
  { key: 'mobileApp', label: 'Mobile app' },
  { key: 'openApi', label: 'Open API' },
  { key: 'ai', label: 'AI features' },
];

// What every RectoCRM page can honestly say it does well.
const SHARED_US = {
  price: {
    title: 'One flat price, not per seat',
    body: 'Pro is £49 a month for up to five users. Adding your third or fourth recruiter does not change the bill.',
  },
  monthly: {
    title: 'Monthly, with no annual contract',
    body: 'Pay monthly and cancel from the Billing page whenever you like. There is also a free plan you can stay on.',
  },
  focus: {
    title: 'The parts you use every day, and little else',
    body: 'Candidates with their CVs, clients and contacts, a pipeline board for every job, placements with the fee in the currency you billed, and tasks. Less to learn and less to pay for.',
  },
  uk: {
    title: 'Built in the UK by a working recruiter',
    body: 'RectoCRM is made by Red Glade Limited, a UK company, and your data is stored in the EU (Ireland). Support comes from the founder by email.',
  },
};

export const COMPETITORS: Competitor[] = [
  {
    slug: 'recruit-crm',
    oneLiner: 'An ATS and CRM for recruitment agencies with email sync, AI sourcing and job posting.',
    bestFor: 'Agencies that want email sync, CV parsing, sourcing and job posting in one system and are happy to pay per user.',
    watchOut: 'Priced per user, with credits for multiposting and AI sourcing. Open API only on Business and above.',
    facts: {
      name: 'Recruit CRM',
      pricingModel: 'Per user',
      priceFor5: '$475 a month (Pro at $95 per user). Annual billing saves up to 17%',
      freePlan: 'No',
      trial: '30 days',
      contract: 'Monthly or annual billing',
      emailSync: 'Yes: two-way email and calendar sync',
      cvParsing: 'Yes: AI resume parsing',
      jobPosting: 'Yes. Multiposting uses credits',
      mobileApp: 'Yes',
      openApi: 'Business plan and above. Zapier on all plans',
      ai: 'Yes: sourcing, parsing and pitching agents. Some use credits',
    },
    sources: [{ label: 'Recruit CRM pricing', url: 'https://recruitcrm.io/pricing/' }],
    vs: {
      title: 'RectoCRM vs Recruit CRM: an honest comparison (2026)',
      description: 'RectoCRM vs Recruit CRM compared on price, features and contracts. Recruit CRM does more; RectoCRM is £49 a month flat for up to five users.',
      verdict: 'Recruit CRM does a lot more than RectoCRM: email sync, CV parsing, AI sourcing, job posting and a mobile app. RectoCRM does less and costs much less. It covers candidates, clients, jobs and placements for £49 a month for up to five people, against $95 per user on Recruit CRM Pro.',
      chooseThem: [
        'You want emails and calendar events logged to records automatically',
        'You parse lots of CVs or source from LinkedIn every day',
        'You post jobs to boards from your CRM',
        'You need a mobile app or an open API',
      ],
      chooseUs: [
        'You are a team of one to five and per-seat pricing hurts',
        'You mostly need candidates, clients, pipelines and placements in one place',
        'You want monthly billing and a free plan rather than a trial',
        'You prefer a simple tool you can learn in an afternoon',
      ],
      theyBetter: [
        { title: 'Email and calendar sync', body: 'Recruit CRM syncs email and calendars both ways, so conversations land on the right record. RectoCRM has no email integration yet; you log notes yourself.' },
        { title: 'CV parsing and sourcing', body: 'Recruit CRM parses CVs with AI and has a Chrome extension and AI sourcing. RectoCRM stores CVs on the candidate but you enter the details.' },
        { title: 'Job posting', body: 'Recruit CRM can multipost jobs to boards (using credits). RectoCRM does not post jobs.' },
        { title: 'Mobile app and integrations', body: 'Recruit CRM has a mobile app, Zapier on every plan and an open API from Business up. RectoCRM runs in the browser and has no integrations.' },
      ],
      weBetter: [
        { title: 'Price for a small team', body: 'Five users on Recruit CRM Pro list at $475 a month. RectoCRM Pro is £49 a month for up to five users, with nothing metered by credits.' },
        SHARED_US.monthly,
        SHARED_US.focus,
        SHARED_US.uk,
      ],
      faqs: [
        { q: 'Is RectoCRM a Recruit CRM clone?', a: 'No. RectoCRM is a separate product made by Red Glade Limited, a UK company, with no connection to Recruit CRM. It was built by a recruiter who wanted something simpler and cheaper for a small desk.' },
        { q: 'Can I move my data from Recruit CRM?', a: 'If you can export your candidates, companies and contacts as CSV files, you can import them yourself on RectoCRM\'s Import screen. Or email us and we\'ll move them across with you.' },
        { q: 'What will I miss if I switch?', a: 'Mainly email and calendar sync, CV parsing, AI sourcing, job posting and the mobile app. If you rely on those every day, Recruit CRM is the better fit today.' },
        { q: 'Is there a free trial?', a: 'There\'s no trial because there\'s a free plan: one user, 25 candidates and three open jobs, with no card needed. Upgrade from Billing when you need more.' },
      ],
    },
  },
  {
    slug: 'bullhorn',
    oneLiner: 'A large staffing and recruitment platform, from a basic ATS up to back office, pay and billing.',
    bestFor: 'Established agencies and staffing firms that need depth, an app marketplace, back office tools and account management.',
    watchOut: 'Starter and Core list per-user prices; higher plans are quote only. Contract terms are not published.',
    facts: {
      name: 'Bullhorn',
      pricingModel: 'Per user on Starter and Core; quote only above that',
      priceFor5: '$495 a month (Starter at $99 per user). Core is $165 per user',
      freePlan: 'No',
      trial: 'Not listed: demo and quote',
      contract: 'Not stated on the pricing page',
      emailSync: 'Yes: Gmail and Outlook integration',
      cvParsing: 'Yes, from Starter',
      jobPosting: 'Yes, with a career portal, from Starter',
      mobileApp: 'Yes: iOS and Android, in all ATS and CRM editions',
      openApi: 'Not listed; app marketplace from Core',
      ai: 'AI search, matching and agents on Pro and Max',
    },
    sources: [
      { label: 'Bullhorn pricing', url: 'https://www.bullhorn.com/pricing/' },
      { label: 'Bullhorn Mobile', url: 'https://www.bullhorn.com/uk/solutions/mobile/' },
      { label: 'Bullhorn email integration', url: 'https://www.bullhorn.com/au/customer-blog/integrating-your-email-with-your-bullhorn-ats/' },
    ],
    vs: {
      title: 'RectoCRM vs Bullhorn: which suits a small agency? (2026)',
      description: 'RectoCRM vs Bullhorn compared on price, features and fit. Bullhorn is built for scale; RectoCRM is £49 a month flat for up to five users.',
      verdict: 'Bullhorn is one of the biggest names in recruitment software, with everything from an ATS to timesheets, invoicing and AI agents. RectoCRM is a small, simple CRM for small agencies. If you need depth and integrations, Bullhorn wins. If you are one to five recruiters who want the basics done well, RectoCRM costs far less.',
      chooseThem: [
        'You run temps or contractors and need timesheets, pay and billing',
        'You want an app marketplace and LinkedIn integrations',
        'You need CV parsing, job posting and email integration',
        'You want an account manager and formal implementation',
      ],
      chooseUs: [
        'You are a small perm desk and want to start today, not after a sales call',
        'Per-user pricing from $99 a seat is more than you need',
        'You want a free plan and monthly billing',
        'You value a tool your team can learn in an afternoon',
      ],
      theyBetter: [
        { title: 'Depth and scale', body: 'Bullhorn covers ATS, CRM, automation, analytics and, with Bullhorn One, timesheets, invoicing and pay and bill. RectoCRM covers the front office basics only.' },
        { title: 'Integrations', body: 'Core includes Bullhorn\'s app marketplace and LinkedIn integrations. RectoCRM has no integrations.' },
        { title: 'Everyday time savers', body: 'CV parsing, job posting with a career portal, Gmail and Outlook integration and a mobile app. RectoCRM has none of these yet.' },
        { title: 'Support and onboarding', body: 'Bullhorn lists free implementation and expert support on Starter and Core, and account managers on higher plans. RectoCRM support is the founder, by email.' },
      ],
      weBetter: [
        { title: 'Price and how you buy', body: 'Five Bullhorn Starter users list at $495 a month and higher plans need a quote. RectoCRM Pro is £49 a month for up to five users, and you can sign up and start in minutes.' },
        SHARED_US.monthly,
        SHARED_US.focus,
        SHARED_US.uk,
      ],
      faqs: [
        { q: 'Is RectoCRM a replacement for Bullhorn?', a: 'For a small perm agency that mainly tracks candidates, clients, jobs and placements, it can be. For temp and contract businesses, or teams that rely on integrations, Bullhorn does far more.' },
        { q: 'How much does Bullhorn cost?', a: `On ${CHECKED}, Bullhorn listed Starter at $99 and Core at $165 per user per month, with Pro, Max and its larger plans priced by quote.` },
        { q: 'Can I move my data from Bullhorn?', a: 'If you can export your candidates, companies and contacts as CSV files, you can import them on RectoCRM\'s Import screen. Or email us and we\'ll help.' },
      ],
    },
  },
  {
    slug: 'loxo',
    oneLiner: 'An AI-led recruiting platform combining ATS, CRM, a sourcing database and outreach.',
    bestFor: 'Teams that source heavily and want contact data, outreach sequences and AI agents alongside their ATS.',
    watchOut: 'Annual contracts paid up front. Core starts at $149 per user; Professional pricing needs a demo.',
    facts: {
      name: 'Loxo',
      pricingModel: 'Per user',
      priceFor5: 'From $745 a month (Core from $149 per user), billed annually',
      freePlan: 'No',
      trial: '7 days on Professional',
      contract: 'Annual, paid up front',
      emailSync: 'Yes: email and calendar sync',
      cvParsing: 'Not listed on the pricing page',
      jobPosting: 'Not listed on the pricing page',
      mobileApp: 'Yes: iPhone app',
      openApi: 'Professional plan',
      ai: 'AI search on Core; AI agents and chat on Professional',
    },
    sources: [
      { label: 'Loxo pricing', url: 'https://www.loxo.co/pricing' },
      { label: 'Loxo on the App Store', url: 'https://apps.apple.com/ca/app/loxo/id6466826856' },
    ],
    vs: {
      title: 'RectoCRM vs Loxo: an honest comparison (2026)',
      description: 'RectoCRM vs Loxo compared on price, contracts and features. Loxo is built around AI sourcing; RectoCRM is £49 a month flat, billed monthly.',
      verdict: 'Loxo is built around finding people: a talent database of 850M+ profiles, contact data, outreach sequences and AI agents, on annual contracts paid up front. RectoCRM does none of the sourcing. It keeps track of the candidates, clients, jobs and placements you already have, for £49 a month, billed monthly.',
      chooseThem: [
        'Sourcing new candidates is the biggest part of your day',
        'You want contact details and outreach sequences in your ATS',
        'You want AI agents doing parts of the search for you',
        'An annual, up-front contract is fine for your budget',
      ],
      chooseUs: [
        'You already have your network and need somewhere to manage it',
        'You would rather pay monthly than commit for a year up front',
        'You want a free plan to try it properly',
        'You need a simple system for one to five recruiters',
      ],
      theyBetter: [
        { title: 'Sourcing and contact data', body: 'Loxo Professional includes Loxo Source, a talent graph of 850M+ professionals, with contact details when available. RectoCRM has no sourcing database.' },
        { title: 'Outreach', body: 'Loxo Professional includes multi-channel outreach sequences, and Core syncs email and calendars. RectoCRM has no email integration.' },
        { title: 'AI', body: 'Loxo has AI search on Core and AI agents and chat on Professional. RectoCRM has no AI features.' },
        { title: 'Apps and integrations', body: 'Loxo has a Chrome extension, an iPhone app, MCP support and an API on Professional. RectoCRM runs in the browser with no integrations.' },
      ],
      weBetter: [
        { title: 'Price and commitment', body: 'Loxo Core starts at $149 per user per month, billed annually and paid up front. RectoCRM Pro is £49 a month for up to five users, billed monthly.' },
        { title: 'A free plan', body: 'Stay on RectoCRM Free for as long as you like: one user, 25 candidates and three open jobs. Loxo lists a 7-day trial on Professional.' },
        SHARED_US.focus,
        SHARED_US.uk,
      ],
      faqs: [
        { q: 'Does RectoCRM find candidates for me?', a: 'No. RectoCRM is a CRM for the candidates and clients you already have. If you need a sourcing database and contact data, Loxo offers that and RectoCRM does not.' },
        { q: 'Do I have to sign an annual contract?', a: 'Not with RectoCRM: paid plans are monthly and you can cancel any time. Loxo\'s pricing page says its plans are annual and paid up front.' },
        { q: 'Can I move my data from Loxo?', a: 'If you can export your candidates, companies and contacts as CSV files, you can import them on RectoCRM\'s Import screen. Or email us and we\'ll help.' },
      ],
    },
  },
  {
    slug: 'manatal',
    oneLiner: 'Low-cost recruitment software with CV parsing, job posting, a Chrome extension and AI.',
    bestFor: 'Small teams that want a lot of features for a low per-user price.',
    watchOut: 'Priced per user. The Professional plan allows 15 jobs per account. Open API only on Enterprise Plus.',
    facts: {
      name: 'Manatal',
      pricingModel: 'Per user',
      priceFor5: '$75 a month billed yearly, or $95 billed monthly (Professional)',
      freePlan: 'No',
      trial: '14 days, no card needed',
      contract: 'Monthly or yearly',
      emailSync: 'Yes: Outlook and Gmail',
      cvParsing: 'Yes, with enrichment',
      jobPosting: 'Yes: free and premium job boards',
      mobileApp: 'Yes',
      openApi: 'Enterprise Plus only',
      ai: 'Yes: enrichment, recommendations and a copilot',
    },
    sources: [{ label: 'Manatal pricing', url: 'https://www.manatal.com/pricing' }],
    vs: {
      title: 'RectoCRM vs Manatal: an honest comparison (2026)',
      description: 'RectoCRM vs Manatal compared on price and features. Manatal has more features and is cheaper for 1 to 3 users; RectoCRM is a flat £49 for up to five.',
      verdict: 'Manatal is hard to beat on features for the money. It has CV parsing, job posting, email integration, a Chrome extension, a mobile app and AI, from $15 per user. For one to three users its list price is lower than ours. RectoCRM\'s case is narrower: one flat £49 a month for up to five users, a free plan you can stay on, no job limit on Pro, and a deliberately simple tool.',
      chooseThem: [
        'You are a team of one to three and want the lowest price',
        'You want CV parsing, job posting and a Chrome extension',
        'You want email integration and a mobile app',
        'You want AI help with matching and enrichment',
      ],
      chooseUs: [
        'You are four or five people and want one flat price',
        'You run more than 15 jobs at a time and want no job cap',
        'You want a free plan rather than a 14-day trial',
        'You want fewer features and a simpler screen',
      ],
      theyBetter: [
        { title: 'Features for the price', body: 'Manatal Professional includes CV parsing and enrichment, job posting to free and premium boards, a careers page, a sourcing Chrome extension, Outlook and Gmail integration, a mobile app and AI. RectoCRM has none of these yet.' },
        { title: 'Price for very small teams', body: 'One to three users on Manatal Professional cost less than RectoCRM Pro at list price ($15 to $19 per user against our flat £49).' },
        { title: 'Room to grow', body: 'Manatal\'s higher plans add workflow automation, a report builder, SSO, an open API and Zapier and n8n integration. RectoCRM has none of these.' },
      ],
      weBetter: [
        { title: 'Flat price from four users up', body: 'RectoCRM Pro stays at £49 a month up to five users. At four or five users that comes in below Manatal\'s per-user list price, and adding someone never changes the bill.' },
        { title: 'No job cap', body: 'Manatal Professional allows 15 jobs per account. RectoCRM Pro has unlimited candidates and jobs.' },
        { title: 'A free plan', body: 'RectoCRM Free has no time limit: one user, 25 candidates and three open jobs. Manatal offers a 14-day trial and no free plan.' },
        SHARED_US.uk,
      ],
      faqs: [
        { q: 'Is Manatal cheaper than RectoCRM?', a: `For one to three users, yes, at list price. On ${CHECKED} Manatal Professional was $15 per user per month billed yearly or $19 billed monthly. RectoCRM Pro is £49 a month flat for up to five users, so from four users RectoCRM costs less.` },
        { q: 'Why would I choose RectoCRM over Manatal?', a: 'If you want a flat price for a team of four or five, unlimited jobs, a free plan you can stay on, or simply a smaller tool with less to learn. If you want the most features per pound, Manatal is the stronger choice.' },
        { q: 'Can I move my data from Manatal?', a: 'If you can export your candidates, companies and contacts as CSV files, you can import them on RectoCRM\'s Import screen. Or email us and we\'ll help.' },
      ],
    },
  },
  {
    slug: 'jobadder',
    oneLiner: 'Australian-founded recruitment software with multiposting, a careers page and a strong mobile app.',
    bestFor: 'Agencies that want a mature system with multiposting, a careers page, a mobile app and a large partner marketplace.',
    watchOut: 'Prices are not published. Annual contracts are standard.',
    facts: {
      name: 'JobAdder',
      pricingModel: 'Not published',
      priceFor5: 'Not published: request pricing',
      freePlan: 'No',
      trial: 'Not mentioned: demo offered',
      contract: 'Annual contracts standard, paid monthly or yearly',
      emailSync: 'Email included, with SMS available',
      cvParsing: 'Yes: automatic resume parsing',
      jobPosting: 'Yes: multiposting and a careers page',
      mobileApp: 'Yes: iOS and Android',
      openApi: 'Essential plan and above',
      ai: 'Adder Intelligence from Essential; Roi-AI on Pro',
    },
    sources: [
      { label: 'JobAdder pricing', url: 'https://jobadder.com/pricing/' },
      { label: 'JobAdder mobile app', url: 'https://jobadder.com/mobile-recruitment' },
      { label: 'JobAdder demo page (resume parsing)', url: 'https://jobadder.com/demo' },
    ],
    vs: {
      title: 'RectoCRM vs JobAdder: an honest comparison (2026)',
      description: 'RectoCRM vs JobAdder compared on pricing, contracts and features. JobAdder is mature and feature-rich; RectoCRM has public pricing and monthly billing.',
      verdict: 'JobAdder is a mature, well-liked system with multiposting, CV parsing, a careers page, a strong mobile app and a large partner marketplace. Its prices are not published and annual contracts are standard. RectoCRM is far simpler, with a public price of £49 a month for up to five users and monthly billing.',
      chooseThem: [
        'You want multiposting and a branded careers page',
        'You recruit on the move and want a full mobile app',
        'You need CV parsing and a partner marketplace',
        'You are comfortable with an annual contract',
      ],
      chooseUs: [
        'You want to see the price before talking to sales',
        'You want monthly billing and no annual contract',
        'You want a free plan to try it properly',
        'You are a small desk that needs the basics, simply',
      ],
      theyBetter: [
        { title: 'Job posting and careers page', body: 'JobAdder includes multiposting and a branded careers page from its Lite plan. RectoCRM does not post jobs.' },
        { title: 'Mobile app', body: 'JobAdder has a full mobile app for iOS and Android, including voice-to-text notes. RectoCRM runs in the browser.' },
        { title: 'CV parsing and automation', body: 'JobAdder parses resumes automatically and adds AI and automation on higher plans. RectoCRM stores CVs but does not parse them.' },
        { title: 'Ecosystem', body: 'JobAdder has a partner marketplace and an open API from Essential. RectoCRM has no integrations.' },
      ],
      weBetter: [
        { title: 'Public pricing', body: 'RectoCRM Pro is £49 a month for up to five users, and you can sign up without a call. JobAdder asks you to request pricing.' },
        SHARED_US.monthly,
        SHARED_US.focus,
        SHARED_US.uk,
      ],
      faqs: [
        { q: 'How much does JobAdder cost?', a: `JobAdder does not publish its prices. On ${CHECKED} every plan on its pricing page said "Request pricing", and the page said annual contracts are standard.` },
        { q: 'Do I need a contract with RectoCRM?', a: 'No. Paid plans are monthly and you can cancel from the Billing page at any time.' },
        { q: 'Can I move my data from JobAdder?', a: 'If you can export your candidates, companies and contacts as CSV files, you can import them on RectoCRM\'s Import screen. Or email us and we\'ll help.' },
      ],
    },
  },
  {
    slug: 'vincere',
    oneLiner: 'A recruitment CRM and ATS (now Access Vincere Evo) with optional AI "Smart Packs" and back office add-ons.',
    bestFor: 'Agencies that want an established CRM with optional AI and back office modules.',
    watchOut: 'From £69 per user plus add-ons, with a 12-month minimum term.',
    facts: {
      name: 'Vincere',
      pricingModel: 'Per user, plus optional Smart Packs per agency',
      priceFor5: 'From £345 a month (from £69 per user)',
      freePlan: 'No',
      trial: 'Not listed',
      contract: '12-month minimum term',
      emailSync: 'Not listed on the pricing page',
      cvParsing: 'Not listed on the pricing page',
      jobPosting: 'Not listed on the pricing page',
      mobileApp: 'Not listed on the pricing page',
      openApi: 'Not listed on the pricing page',
      ai: 'Smart Packs from £25 per agency per month',
    },
    sources: [{ label: 'Vincere pricing', url: 'https://www.vincere.io/pricing' }],
  },
];

export const bySlug = (slug: string): Competitor => {
  const c = COMPETITORS.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown competitor: ${slug}`);
  return c;
};

export interface AlternativesPage {
  slug: string;
  subject: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  // Why people look elsewhere, from published facts only.
  reasons: Point[];
  // Order matters: RectoCRM is always listed first, as our own product.
  options: { slug: string; why: string }[];
  faqs: Faq[];
}

export const ALTERNATIVES: AlternativesPage[] = [
  {
    slug: 'recruit-crm',
    subject: 'recruit-crm',
    title: 'Recruit CRM alternatives for small agencies (2026)',
    description: 'Five Recruit CRM alternatives compared on price, contracts and features, including flat-price and low-cost options for small recruitment agencies.',
    h1: 'Recruit CRM alternatives for small agencies',
    intro: [
      'Recruit CRM is a capable system, but it is priced per user ($95 a month per user on Pro at list price) and some features, like multiposting and AI sourcing, use credits on top. For a small agency that adds up quickly.',
      'Below are five alternatives, what each is best for and what to watch out for. RectoCRM is our product, so it is listed first, and we have tried to be fair to everyone else.',
    ],
    reasons: [
      { title: 'Per-user pricing', body: 'Five users on Pro list at $475 a month.' },
      { title: 'Credits on top', body: 'Multiposting costs 25 credits per job, and AI sourcing and advanced analytics also use credits.' },
      { title: 'More than you need', body: 'If you mainly track candidates, clients and placements, you may be paying for features you do not use.' },
    ],
    options: [
      { slug: 'manatal', why: 'The closest match on features for much less money per user.' },
      { slug: 'jobadder', why: 'A mature, established system with a large partner marketplace.' },
      { slug: 'vincere', why: 'An established CRM with optional AI and back office add-ons.' },
      { slug: 'bullhorn', why: 'If you are growing fast and need depth and integrations.' },
    ],
    faqs: [
      { q: 'What is the cheapest alternative to Recruit CRM?', a: `For one to three users, Manatal has the lowest list price of the tools here ($15 to $19 per user per month on ${CHECKED}). From four users, RectoCRM's flat £49 a month for up to five users is lower. RectoCRM also has a free plan.` },
      { q: 'Which Recruit CRM alternative has the most features?', a: 'Bullhorn and JobAdder are the most fully featured here. Manatal offers a lot of features at a low price.' },
      { q: 'Is RectoCRM related to Recruit CRM?', a: 'No. RectoCRM is a separate product made by Red Glade Limited, a UK company, with no connection to Recruit CRM.' },
    ],
  },
  {
    slug: 'bullhorn',
    subject: 'bullhorn',
    title: 'Bullhorn alternatives for small recruitment agencies (2026)',
    description: 'Bullhorn alternatives compared for small agencies: published prices, contract terms and features, from flat-price CRMs to full ATS platforms.',
    h1: 'Bullhorn alternatives for small recruitment agencies',
    intro: [
      'Bullhorn is built to scale, from a basic ATS up to timesheets, invoicing and AI agents. For a small perm agency that can be more system, and more cost, than you need: Starter lists at $99 per user per month, and most plans are priced by quote.',
      'These are the alternatives worth a look if you are a smaller team. RectoCRM is our product, so it is listed first; we have tried to describe the others fairly.',
    ],
    reasons: [
      { title: 'Cost per seat', body: 'Starter is $99 and Core $165 per user per month at list price.' },
      { title: 'Buying through sales', body: 'Pro, Max and the larger plans need a quote.' },
      { title: 'Scale you may not need', body: 'Much of Bullhorn\'s depth, like pay and bill or VMS automation, matters most to larger staffing firms.' },
    ],
    options: [
      { slug: 'manatal', why: 'Lots of features at a low per-user price, with a free trial.' },
      { slug: 'jobadder', why: 'A mature, full-featured system for agencies that still want depth.' },
      { slug: 'recruit-crm', why: 'A strong all-rounder with email sync, AI sourcing and job posting.' },
      { slug: 'vincere', why: 'An established CRM with optional AI and back office add-ons.' },
    ],
    faqs: [
      { q: 'What is the best Bullhorn alternative for a small agency?', a: 'It depends on what you need. For the lowest cost and a simple system, RectoCRM or Manatal. For something closer to Bullhorn\'s depth, JobAdder or Recruit CRM.' },
      { q: 'Does any alternative handle temps and timesheets like Bullhorn One?', a: 'None of the tools on this page match Bullhorn One\'s timesheets and pay and bill. RectoCRM is built for perm recruitment and does not handle them.' },
      { q: 'Can I try RectoCRM without talking to sales?', a: 'Yes. Create a free account and start straight away. There is no call and no card needed.' },
    ],
  },
  {
    slug: 'loxo',
    subject: 'loxo',
    title: 'Loxo alternatives without annual contracts (2026)',
    description: 'Loxo alternatives compared on price, contracts and features, including options with monthly billing and free plans for small agencies.',
    h1: 'Loxo alternatives without annual contracts',
    intro: [
      'Loxo is built around AI sourcing: a large talent database, contact data, outreach and AI agents. Its plans are annual and paid up front, and Core starts at $149 per user per month.',
      'If you do not need a sourcing database, or you would rather pay monthly, these are the alternatives to look at. RectoCRM is our product and is listed first; the others are described as fairly as we can.',
    ],
    reasons: [
      { title: 'Annual, up-front contracts', body: 'Loxo\'s plans are billed annually and paid up front.' },
      { title: 'Price per seat', body: 'Core starts at $149 per user per month; Professional needs a demo for pricing.' },
      { title: 'Sourcing you may not use', body: 'If your candidates come from your network and referrals, a large sourcing database matters less.' },
    ],
    options: [
      { slug: 'manatal', why: 'Monthly billing available, with a sourcing Chrome extension and AI.' },
      { slug: 'recruit-crm', why: 'AI sourcing and a Chrome extension, billed monthly or annually.' },
      { slug: 'jobadder', why: 'A mature, full-featured agency system.' },
      { slug: 'bullhorn', why: 'If you want depth, integrations and AI at a larger scale.' },
    ],
    faqs: [
      { q: 'Which Loxo alternatives can I pay monthly?', a: `On ${CHECKED}, RectoCRM, Manatal and Recruit CRM all offered monthly billing. JobAdder said annual contracts are standard, and Bullhorn did not state its terms.` },
      { q: 'Does RectoCRM have a sourcing database like Loxo?', a: 'No. RectoCRM is a CRM for the candidates and clients you already have. If sourcing is central to your work, look at Loxo, Recruit CRM or Manatal.' },
      { q: 'Is there a free option?', a: 'RectoCRM has a free plan with no time limit: one user, 25 candidates and three open jobs.' },
    ],
  },
];
