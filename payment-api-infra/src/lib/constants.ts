// Logo cloud

export type BillingCycle = 'monthly' | 'annual'

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'For indie developers and side projects getting started.',
    cta: 'Get started free',
    ctaVariant: 'outline' as const,
    featured: false,
    features: [
      { label: 'Up to $10k/mo volume',      included: true  },
      { label: '2.9% + 30¢ per transaction', included: true  },
      { label: '5 payment methods',          included: true  },
      { label: 'Basic analytics dashboard',  included: true  },
      { label: 'Smart routing',              included: false },
      { label: 'Priority support',           included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 49,
    annualPrice: 39,
    description: 'Flat fee + 1.9% per transaction. Best for $10k–$500k/mo.',
    annualDescription: 'Billed $468/yr. Flat fee + 1.9% per transaction.',
    cta: 'Start 14-day trial',
    ctaVariant: 'default' as const,
    featured: true,
    badge: 'Most popular',
    features: [
      { label: 'Unlimited volume',           included: true },
      { label: '1.9% + 20¢ per transaction', included: true },
      { label: '40+ payment methods',        included: true },
      { label: 'Smart routing + fraud ML',   included: true },
      { label: 'Real-time reconciliation',   included: true },
      { label: 'Email + chat support',       included: true },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: null,   // null = "Custom"
    annualPrice: null,
    description: 'Volume discounts, SLAs, dedicated infra. Let\'s talk.',
    cta: 'Contact sales',
    ctaVariant: 'outline' as const,
    featured: false,
    features: [
      { label: 'Everything in Pro',              included: true },
      { label: 'Negotiated transaction rates',   included: true },
      { label: 'Dedicated account manager',      included: true },
      { label: '99.99% uptime SLA',              included: true },
      { label: 'Custom contract & invoicing',    included: true },
      { label: '24/7 phone support',             included: true },
    ],
  },
] as const

export const LOGO_CLOUD = [
  { name: 'Vercel',     bg: '#1a1a2e', fg: '#fff',     letter: 'V' },
  { name: 'Notion',     bg: '#F1EFE8', fg: '#2C2C2A',  letter: 'N' },
  { name: 'Linear',     bg: '#5B5BD6', fg: '#fff',     letter: 'L' },
  { name: 'Figma',      bg: '#F24E1E', fg: '#fff',     letter: 'F' },
  { name: 'Stripe',     bg: '#635BFF', fg: '#fff',     letter: 'S' },
  { name: 'Shopify',    bg: '#008060', fg: '#fff',     letter: 'S' },
  { name: 'Airbnb',     bg: '#FF385C', fg: '#fff',     letter: 'A' },
  { name: 'Twilio',     bg: '#F22F46', fg: '#fff',     letter: 'T' },
  { name: 'Atlassian',  bg: '#0052CC', fg: '#fff',     letter: 'A' },
] as const

// Stats bar
export const STATS = [
  { number: '$2.4B',   suffix: '',    desc: 'processed last quarter' },
  { number: '180',     suffix: '+',   desc: 'countries supported'    },
  { number: '99.99',   suffix: '%',   desc: 'uptime SLA'             },
  { number: '<80',     suffix: 'ms',  desc: 'median API latency'     },
] as const

export const FEATURES = [
  {
    id: 'api',
    icon: 'api',
    iconBg: 'bg-blue-50',
    title: 'One API, all payment methods',
    desc: 'Cards, bank transfers, wallets, BNPL — one integration covers every method your customers expect.',
    size: 'wide' as const,   // spans 2 cols
  },
  {
    id: 'uptime',
    icon: 'uptime',
    iconBg: 'bg-green-50',
    title: '99.99% uptime SLA',
    desc: 'Redundant infrastructure across 3 regions. Failover in under 200ms.',
    size: 'normal' as const,
  },
  {
    id: 'security',
    icon: 'security',
    iconBg: 'bg-amber-50',
    title: 'Bank-grade security',
    desc: 'PCI-DSS Level 1 certified. Every transaction encrypted end-to-end.',
    size: 'tall' as const,   // spans 2 rows
  },
  {
    id: 'reconciliation',
    icon: 'reconciliation',
    iconBg: 'bg-teal-50',
    title: 'Real-time reconciliation',
    desc: 'Every transaction matched automatically. No more end-of-month spreadsheet hell.',
    size: 'normal' as const,
  },
  {
    id: 'payouts',
    icon: 'payouts',
    iconBg: 'bg-violet-50',
    title: 'Global payouts',
    desc: 'Pay vendors and contractors in 180+ countries in local currency.',
    size: 'normal' as const,
  },
] as const

export const SECURITY_CHECKS = [
  { label: 'PCI-DSS L1',   status: 'Active',    color: 'green' },
  { label: 'TLS 1.3',      status: 'Enforced',  color: 'green' },
  { label: '3D Secure 2',  status: 'Active',    color: 'green' },
  { label: 'Fraud ML',     status: 'Running',   color: 'blue'  },
  { label: 'SOC 2 Type II',status: 'Certified', color: 'green' },
] as const

export const PAYOUT_CURRENCIES = [
  { flag: '🇺🇸', code: 'USD', bg: 'bg-blue-50',   text: 'text-blue-900'   },
  { flag: '🇪🇺', code: 'EUR', bg: 'bg-green-50',  text: 'text-green-900'  },
  { flag: '🇮🇳', code: 'INR', bg: 'bg-amber-50',  text: 'text-amber-900'  },
  { flag: '🇬🇧', code: 'GBP', bg: 'bg-violet-50', text: 'text-violet-900' },
  { flag: '🇸🇬', code: 'SGD', bg: 'bg-teal-50',   text: 'text-teal-900'   },
] as const

export const TESTIMONIALS = [
  {
    id: 't1',
    quote: 'We replaced three different payment vendors with Nexus in a weekend. Our checkout conversion went up 18% in the first month alone.',
    highlight: 'Our checkout conversion went up 18%',
    author: { name: 'Arjun Rao',   role: 'CTO, Kargo Labs',      initials: 'AR', bg: 'bg-blue-50',   text: 'text-blue-900'   },
    rating: 5,
    col: 0,
  },
  {
    id: 't2',
    quote: 'The reconciliation API alone saved my finance team two full days per month. I genuinely didn\'t think that was possible before Nexus.',
    highlight: 'two full days per month',
    author: { name: 'Shreya Patel', role: 'Head of Finance, Mosaic', initials: 'SP', bg: 'bg-teal-50',   text: 'text-teal-900'   },
    rating: 5,
    col: 1,
  },
  {
    id: 't3',
    quote: 'We\'re processing payments in 14 countries now. Zero additional integration work. The smart routing just handled it.',
    highlight: 'Zero additional integration work.',
    author: { name: 'David Kim',    role: 'Founder, Flowrush',     initials: 'DK', bg: 'bg-violet-50', text: 'text-violet-900' },
    rating: 5,
    col: 1,
  },
  {
    id: 't4',
    quote: 'Onboarding took 40 minutes. Our previous provider took 6 weeks and three compliance reviews. I\'m not going back.',
    highlight: '6 weeks and three compliance reviews',
    author: { name: 'Maria Lopez',  role: 'CEO, Parcel Studio',    initials: 'ML', bg: 'bg-amber-50',  text: 'text-amber-900'  },
    rating: 5,
    col: 2,
  },
  {
    id: 't5',
    quote: 'The fraud ML caught a $40k attempted chargeback in our first week. Paid for two years of Pro in one block.',
    highlight: 'Paid for two years of Pro',
    author: { name: 'Tarun Nair',   role: 'Founder, Draftbit',     initials: 'TN', bg: 'bg-orange-50', text: 'text-orange-900' },
    rating: 5,
    col: 2,
  },
] as const

export const TESTIMONIAL_METRICS = [
  { number: '18%',  label: 'average increase in checkout conversion after switching', source: 'Based on 340 teams tracked over 90 days', col: 0 },
  { number: '4.2×', label: 'faster reconciliation vs manual processes',               source: 'Internal benchmark, Q1 2026',           col: 1 },
  { number: '$40k', label: 'average fraud blocked per enterprise customer in year one',source: 'Fraud ML report, 2026',                 col: 2 },
] as const

export const FAQS = [
  {
    q: 'How long does it take to integrate Nexus Pay?',
    a: 'Most teams are live within a single afternoon. Our API is REST-based with SDKs for Node, Python, Ruby, Go, and Java. We also offer a no-code checkout link if you want to start collecting payments in under 10 minutes.',
  },
  {
    q: 'What countries and currencies do you support?',
    a: 'Nexus supports payments in 180+ countries and 135+ currencies. Payouts are available in 80 countries with local bank settlement. Smart routing automatically selects the best payment rail per transaction.',
  },
  {
    q: 'Is Nexus PCI-DSS compliant?',
    a: 'Yes — Nexus is PCI-DSS Level 1 certified, the highest level of compliance. Card data never touches your servers. We handle tokenisation, encryption, and 3D Secure 2 authentication for you.',
  },
  {
    q: 'Can I switch from Stripe or Razorpay without downtime?',
    a: 'Yes. We provide a migration toolkit that imports your existing customers, subscriptions, and payment methods. Most teams complete migration with zero downtime using our parallel-run mode.',
  },
  {
    q: 'How does smart routing work?',
    a: 'Our ML model scores each transaction across 40+ signals — card type, issuer, geography, time of day — and routes it through the acquirer most likely to succeed. This typically lifts authorisation rates by 3–6%.',
  },
  {
    q: 'What happens if there is a dispute or chargeback?',
    a: 'We automatically gather evidence and submit it on your behalf. Our fraud ML flags high-risk transactions before they complete, and our chargeback win rate across Pro customers is 74%.',
  },
  {
    q: 'Do you charge for failed transactions?',
    a: 'No. You only pay when a payment succeeds. Failed authorisations, retries, and network declines are free. We want our incentives aligned with yours.',
  },
  {
    q: 'Is there a free trial on the Pro plan?',
    a: 'Yes — 14 days, no credit card required. Full access to all Pro features. After the trial you can downgrade to Starter at any time.',
  },
] as const

export const FOOTER_LINKS = {
  product: [
    { label: 'Payments',        href: '#' },
    { label: 'Payouts',         href: '#' },
    { label: 'Reconciliation',  href: '#' },
    { label: 'Fraud protection',href: '#' },
    { label: 'Smart routing',   href: '#' },
    { label: 'Changelog',       href: '#' },
  ],
  developers: [
    { label: 'Documentation',   href: '#' },
    { label: 'API reference',   href: '#' },
    { label: 'SDKs',            href: '#' },
    { label: 'Status page',     href: '#' },
    { label: 'Webhooks',        href: '#' },
    { label: 'GitHub',          href: '#' },
  ],
  company: [
    { label: 'About',           href: '#' },
    { label: 'Blog',            href: '#' },
    { label: 'Careers',         href: '#' },
    { label: 'Press kit',       href: '#' },
    { label: 'Contact',         href: '#' },
    { label: 'Security',        href: '#' },
  ],
} as const

export const CTA_TRUST_ITEMS = [
  'No setup fees',
  '14-day Pro trial',
  'Cancel anytime',
  'PCI-DSS L1',
] as const