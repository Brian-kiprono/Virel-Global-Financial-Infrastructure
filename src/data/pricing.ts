import { PricingPlan } from '../types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For early-stage teams & prototypes',
    monthlyFeeUsd: 0,
    domesticRatePercent: 2.9,
    fixedFeeUsd: 0.3,
    internationalAddPercent: 1.5,
    fxSpreadPercent: 1.0,
    payoutFeeNote: 'Standard 2-day bank payout included ($0.00)',
    description:
      'Proposed transparent pay-as-you-go schedule with zero monthly fixed platform commitment.',
    highlights: [
      'Up to $100,000 monthly demo processing benchmark',
      'Unified card, wallet, and bank transfer acceptance',
      'Standard 2-business-day local currency payouts',
      'Full API sandbox, webhooks & CSV exports',
    ],
    ctaLabel: 'Explore Starter in Demo',
  },
  {
    id: 'growth',
    name: 'Growth',
    audience: 'For scaling international operations',
    monthlyFeeUsd: 199,
    domesticRatePercent: 2.4,
    fixedFeeUsd: 0.25,
    internationalAddPercent: 1.0,
    fxSpreadPercent: 0.6,
    payoutFeeNote: 'Multi-currency treasury & next-day settlement',
    description:
      'Lower per-transaction margins and reduced cross-border spreads for high-velocity SaaS and commerce.',
    highlights: [
      'Lower domestic & cross-border processing rates',
      'Multi-currency collection accounts (USD, EUR, GBP, SGD)',
      'Automated recurring billing & proration workflows',
      'Priority engineering & onboarding support',
    ],
    ctaLabel: 'Estimate Growth Costs',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For global platforms & custom volume',
    monthlyFeeUsd: 899,
    domesticRatePercent: 1.85,
    fixedFeeUsd: 0.18,
    internationalAddPercent: 0.65,
    fxSpreadPercent: 0.35,
    payoutFeeNote: 'Custom treasury corridors & batch disbursements',
    description:
      'Illustrative custom-volume framework with interchange-plus options, dedicated corridors, and SLA governance.',
    highlights: [
      'Custom volume-tiered processing benchmarks',
      'Dedicated multi-entity ledger & batch payout rails',
      'Configurable Sentinel risk rules & dispute tooling',
      'Dedicated solutions architect & custom reporting',
    ],
    ctaLabel: 'Contact Solutions Team',
  },
];

export interface ComparisonRow {
  capability: string;
  category: string;
  starter: string;
  growth: string;
  enterprise: string;
}

export const PRICING_COMPARISON: ComparisonRow[] = [
  {
    category: 'Illustrative Fees (Demo)',
    capability: 'Monthly platform fee',
    starter: '$0 / month',
    growth: '$199 / month',
    enterprise: '$899 / month (illustrative)',
  },
  {
    category: 'Illustrative Fees (Demo)',
    capability: 'Domestic card & wallet rate',
    starter: '2.90% + $0.30',
    growth: '2.40% + $0.25',
    enterprise: '1.85% + $0.18 (tiered)',
  },
  {
    category: 'Illustrative Fees (Demo)',
    capability: 'International card surcharge',
    starter: '+1.50%',
    growth: '+1.00%',
    enterprise: '+0.65%',
  },
  {
    category: 'Illustrative Fees (Demo)',
    capability: 'Currency conversion spread',
    starter: '1.00%',
    growth: '0.60%',
    enterprise: '0.35%',
  },
  {
    category: 'Platform & Treasury',
    capability: 'Virtual collection accounts',
    starter: 'USD only',
    growth: 'USD, EUR, GBP, SGD',
    enterprise: 'Custom multi-entity corridors',
  },
  {
    category: 'Platform & Treasury',
    capability: 'Payout cadence',
    starter: 'Standard 2-day',
    growth: 'Next-day & scheduled',
    enterprise: 'Priority & batch API',
  },
  {
    category: 'Platform & Treasury',
    capability: 'Suggested monthly volume',
    starter: 'Up to $100k',
    growth: '$100k – $2M',
    enterprise: '$2M+ custom',
  },
  {
    category: 'Developer & Controls',
    capability: 'Webhook endpoints',
    starter: 'Up to 3 endpoints',
    growth: 'Up to 15 endpoints',
    enterprise: 'Unlimited + custom signing',
  },
  {
    category: 'Developer & Controls',
    capability: 'Team seats & RBAC',
    starter: 'Up to 3 seats',
    growth: 'Up to 20 seats',
    enterprise: 'Unlimited + audit logs',
  },
  {
    category: 'Developer & Controls',
    capability: 'Support response',
    starter: 'Standard portal support',
    growth: 'Priority business hours',
    enterprise: 'Dedicated solutions engineer',
  },
];
