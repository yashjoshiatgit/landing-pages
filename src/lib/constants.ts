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