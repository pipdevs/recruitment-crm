import { Check } from 'lucide-react';

// Palette: ink (deep teal) for text and dark bands, brand teal for actions,
// mist for quiet surfaces, marigold reserved for placements and money.
const INK = '#0E3B3A';

const CONTACT = 'hello@rectocrm.com';
const APP = 'https://app.rectocrm.com';

const BOARD = [
  {
    stage: 'Applied',
    cards: [
      { name: 'Priya Nair', role: 'Data Engineer', client: 'Northgate Systems' },
      { name: 'Tom Becker', role: 'Frontend Developer', client: 'Brightwater Labs' },
    ],
  },
  {
    stage: 'Interview',
    cards: [
      { name: 'Ana Ruiz', role: 'Product Designer', client: 'Kestrel Health' },
    ],
  },
  { stage: 'Offer', cards: [] },
  { stage: 'Placed', cards: [] },
];

const MOVING = { name: 'Jonas Weber', role: 'Senior Backend Engineer', client: 'Alpenrot AG', fee: 'CHF 21,600' };

// Published list prices for 5 users, checked November 2026.
const DESK_COST = [
  { name: 'RectoCRM Pro', amount: '£49', width: '13%', note: 'flat, up to 5 users' },
  { name: 'Vincere', amount: 'from £345', width: '92%', note: '£69 per user, before add-ons' },
  { name: 'Recruit CRM', amount: 'from $475', width: '100%', note: '$95 per user, billed annually' },
];

const WHATS_IN_IT = [
  {
    title: 'Candidates',
    points: [
      'Profiles with their CVs stored on the record (PDF and Word).',
      'A relationship status that stays separate from each job they are in.',
      'Search that ignores accents, so "Muller" finds Müller.',
    ],
  },
  {
    title: 'Clients and contacts',
    points: [
      'Companies marked prospect, client or past, with their contacts and hiring managers.',
      'Notes, stage moves and status changes on one timeline per record.',
    ],
  },
  {
    title: 'Jobs and pipelines',
    points: [
      'A pipeline board for every job, from Applied to Placed.',
      'Pay as a range in any currency, for salaries and day rates.',
    ],
  },
  {
    title: 'Placements and fees',
    points: [
      'Fees recorded in the currency you billed, with totals kept per currency.',
      'Placing a candidate updates their status for you.',
    ],
  },
  {
    title: 'Tasks and team',
    points: [
      'Tasks with an owner and a due date.',
      'Invite your team and see who is working on what.',
    ],
  },
  {
    title: 'Imports',
    points: [
      'Bring candidates, companies and contacts across from a CSV export.',
    ],
  },
];

const PLANS = [
  {
    name: 'Free',
    price: '£0',
    period: '',
    summary: 'For trying it on your own desk.',
    features: ['1 user', '25 candidates', '3 open jobs', 'Pipelines, notes and tasks', 'CSV import'],
    featured: false,
  },
  {
    name: 'Pro',
    price: '£49',
    period: 'a month',
    summary: 'For a small agency.',
    features: ['Up to 5 users', 'Unlimited candidates and jobs', 'Placements and fee tracking', 'Team access', 'Email support from the founder'],
    featured: true,
  },
  {
    name: 'Growth',
    price: '£99',
    period: 'a month',
    summary: 'For a growing agency.',
    features: ['Up to 15 users', 'Everything in Pro', 'Help moving your data across'],
    featured: false,
  },
];

const KEYFRAMES = `
@keyframes recto-leave { 0%, 35% { opacity: 1; transform: none; } 55%, 100% { opacity: 0; transform: translateX(24px); } }
@keyframes recto-arrive { 0%, 45% { opacity: 0; transform: translateX(-24px); } 70%, 100% { opacity: 1; transform: none; } }
@keyframes recto-fee { 0%, 70% { opacity: 0; transform: scale(.9); } 85%, 100% { opacity: 1; transform: none; } }
.recto-leave { animation: recto-leave 2.6s ease-in-out forwards; }
.recto-arrive { animation: recto-arrive 2.6s ease-in-out forwards; }
.recto-fee { animation: recto-fee 2.6s ease-out forwards; }
@media (prefers-reduced-motion: reduce) {
  .recto-leave { animation: none; opacity: 0; }
  .recto-arrive, .recto-fee { animation: none; opacity: 1; }
}
`;

function Card({ name, role, client }: { name: string; role: string; client: string }) {
  return (
    <div className="rounded-md bg-white border border-[#D5E3E1] px-3 py-2.5">
      <p className="text-[13px] font-semibold text-[#0E3B3A] leading-tight">{name}</p>
      <p className="text-[12px] text-[#5B6E6C] leading-snug mt-0.5">{role}</p>
      <p className="text-[12px] text-[#0D9488] leading-snug">{client}</p>
    </div>
  );
}

function PipelineBoard() {
  return (
    <div
      role="img"
      aria-label={`A job pipeline board. ${MOVING.name} moves from Offer to Placed, and a fee of ${MOVING.fee} is recorded.`}
      className="rounded-xl bg-[#EEF4F3]"
    >
      <div className="flex items-baseline justify-between gap-4 px-4 pt-4 pb-3 border-b border-[#D5E3E1]" aria-hidden="true">
        <p className="text-sm font-semibold">{MOVING.role} · {MOVING.client}</p>
        <p className="text-[12px] text-[#5B6E6C]">4 candidates</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-2.5 p-3 sm:p-4" aria-hidden="true">
        {BOARD.map((column) => (
          <div key={column.stage} className={`flex-col gap-2 ${column.stage === 'Applied' ? 'hidden sm:flex' : 'flex'}`}>
            <p className="text-[12px] font-medium text-[#5B6E6C] px-1">{column.stage}</p>
            {column.cards.map((card) => <Card key={card.name} {...card} />)}
            {column.stage === 'Offer' && (
              <div className="recto-leave"><Card {...MOVING} /></div>
            )}
            {column.stage === 'Placed' && (
              <div className="recto-arrive">
                <div className="rounded-md bg-white border-2 border-[#E9B23F] px-3 py-2.5">
                  <p className="text-[13px] font-semibold text-[#0E3B3A] leading-tight">{MOVING.name}</p>
                  <p className="text-[12px] text-[#5B6E6C] leading-snug mt-0.5">{MOVING.role}</p>
                  <p className="text-[12px] text-[#0D9488] leading-snug">{MOVING.client}</p>
                  <p className="recto-fee mt-2 inline-block rounded bg-[#FCEFC7] px-1.5 py-0.5 text-[12px] font-semibold text-[#7A5410]">
                    Fee {MOVING.fee}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const primaryButton =
  'inline-flex items-center justify-center rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold px-6 py-3.5 no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]';

export function Landing() {
  return (
    <div className="font-sans bg-white text-[#0E3B3A]">
      <style>{KEYFRAMES}</style>

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#E3ECEA]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2 no-underline text-[#0E3B3A]">
            <span className="w-7 h-7 rounded-md bg-[#0D9488] text-white text-sm font-bold flex items-center justify-center">R</span>
            <span className="font-semibold text-lg tracking-tight">RectoCRM</span>
          </a>
          <div className="flex items-center gap-4 sm:gap-6 whitespace-nowrap">
            <a href="#pricing" className="hidden sm:inline text-sm text-[#5B6E6C] hover:text-[#0E3B3A] no-underline">Pricing</a>
            <a href="/compare" className="hidden sm:inline text-sm text-[#5B6E6C] hover:text-[#0E3B3A] no-underline">Compare</a>
            <a href={`${APP}/login`} className="text-sm text-[#5B6E6C] hover:text-[#0E3B3A] no-underline">Sign in</a>
            <a href={`${APP}/signup`} className="rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold px-4 py-2 no-underline transition-colors">
              <span className="sm:hidden">Sign up</span>
              <span className="hidden sm:inline">Create free account</span>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
        <div>
          <h1 className="text-[2.75rem] leading-[1.05] md:text-[3.75rem] font-semibold tracking-[-0.02em]">
            Run your agency's desk for £49 a month.
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#4A5B5A] max-w-[34rem]">
            Candidates, clients, jobs and placements in one tidy system, built by a working recruiter.
            One flat price for up to five people, so there's no per-seat maths.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={`${APP}/signup`} className={primaryButton}>Create free account</a>
            <a href="#pricing" className="inline-flex items-center justify-center rounded-lg border border-[#C9DAD7] hover:border-[#0E3B3A] text-[#0E3B3A] font-medium px-6 py-3.5 no-underline transition-colors">
              See pricing
            </a>
          </div>
          <p className="mt-4 text-sm text-[#5B6E6C]">Free plan with no card. Paid plans are monthly and cancel any time.</p>
        </div>
        <PipelineBoard />
      </section>

      {/* WHAT A DESK COSTS */}
      <section className="bg-[#EEF4F3]">
        <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.015em] leading-tight">What five recruiters pay each month</h2>
            <p className="mt-4 text-[#4A5B5A] leading-relaxed max-w-[28rem]">
              The big platforms charge for every seat, then sell features back as add-ons. RectoCRM charges per agency.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            {DESK_COST.map((row, i) => (
              <div key={row.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className={`font-semibold ${i === 0 ? 'text-[#0D9488]' : ''}`}>{row.name}</p>
                  <p className="text-lg font-semibold tabular-nums">{row.amount}</p>
                </div>
                <div className="mt-2 h-3 rounded-full bg-white">
                  <div className={`h-3 rounded-full ${i === 0 ? 'bg-[#0D9488]' : 'bg-[#9DB5B2]'}`} style={{ width: row.width }} />
                </div>
                <p className="mt-1.5 text-sm text-[#5B6E6C]">{row.note}</p>
              </div>
            ))}
            <p className="text-xs text-[#5B6E6C]">Published list prices for 5 users, checked November 2026.</p>
            <a href="/compare" className="text-sm font-medium text-[#0D9488] no-underline hover:underline">See how RectoCRM compares, feature by feature →</a>
          </div>
        </div>
      </section>

      {/* WHAT'S IN IT */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.015em] leading-tight max-w-[36rem]">
          The parts of a recruitment CRM you use every day
        </h2>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {WHATS_IN_IT.map((group) => (
            <div key={group.title} className="border-t-2 border-[#0E3B3A] pt-5">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {group.points.map((point) => (
                  <li key={point} className="text-[15px] leading-relaxed text-[#4A5B5A]">{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SWITCHING */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-xl border border-[#C9DAD7] p-8 md:p-12 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.01em]">Moving from Recruit CRM or Vincere?</h2>
            <p className="mt-4 text-[#4A5B5A] leading-relaxed max-w-[34rem]">
              Export your candidates, companies and contacts as CSV files and import them yourself in a few minutes.
              Or email us and we'll move them across with you.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 md:justify-self-end">
            <a href={`${APP}/signup`} className={primaryButton}>Create free account</a>
            <a href={`mailto:${CONTACT}?subject=Moving%20to%20RectoCRM`} className="inline-flex items-center justify-center rounded-lg border border-[#C9DAD7] hover:border-[#0E3B3A] text-[#0E3B3A] font-medium px-6 py-3.5 no-underline transition-colors">
              Email us
            </a>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#EEF4F3] scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.015em]">Pricing</h2>
          <p className="mt-3 text-[#4A5B5A]">Per agency, not per seat. Start on Free and upgrade from Billing when you need more.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-5 items-stretch">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-7 flex flex-col ${plan.featured ? 'bg-[#0E3B3A] text-white' : 'bg-white'}`}
              >
                <p className="font-semibold text-lg">{plan.name}</p>
                <p className={`text-sm mt-1 ${plan.featured ? 'text-[#B7CFCC]' : 'text-[#5B6E6C]'}`}>{plan.summary}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight tabular-nums">{plan.price}</span>
                  {plan.period && <span className={plan.featured ? 'text-[#B7CFCC]' : 'text-[#5B6E6C]'}>{plan.period}</span>}
                </p>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-[15px]">
                      <Check className={`w-4 h-4 mt-1 flex-shrink-0 ${plan.featured ? 'text-[#5FD3C6]' : 'text-[#0D9488]'}`} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`${APP}/signup`}
                  className={`mt-8 inline-flex justify-center rounded-lg px-5 py-3 font-semibold no-underline transition-colors ${
                    plan.featured ? 'bg-white text-[#0E3B3A] hover:bg-[#E3F2F0]' : 'bg-[#0D9488] text-white hover:bg-[#0F766E]'
                  }`}
                >
                  Create free account
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDING AGENCIES */}
      <section style={{ backgroundColor: INK }} className="text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.015em] leading-tight">Pro free for three months for our first ten agencies</h2>
            <p className="mt-4 text-[#B7CFCC] leading-relaxed max-w-[34rem]">
              RectoCRM is in beta. Use it for your real work, tell us honestly what's missing, and Pro is free for your first three months.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT}?subject=Founding%20agency`}
            className="md:justify-self-end inline-flex items-center justify-center rounded-lg bg-white hover:bg-[#E3F2F0] text-[#0E3B3A] font-semibold px-6 py-3.5 no-underline transition-colors"
          >
            Email us for a founding spot
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-[#5B6E6C]">
        <p>
          RectoCRM © 2026
        </p>
        <div className="flex gap-6">
          <a href="/compare" className="hover:text-[#0E3B3A] no-underline">Compare</a>
          <a href="/privacy" className="hover:text-[#0E3B3A] no-underline">Privacy</a>
          <a href="/terms" className="hover:text-[#0E3B3A] no-underline">Terms</a>
          <a href={`mailto:${CONTACT}`} className="hover:text-[#0E3B3A] no-underline">{CONTACT}</a>
        </div>
      </footer>
    </div>
  );
}
