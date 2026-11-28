import { CurrencyCode, PaymentMethodType } from '../types';

export interface RegionNode {
  id: string;
  name: string;
  hubCity: string;
  currency: CurrencyCode;
  svgX: number;
  svgY: number;
  demoSharePercent: number;
  demoMonthlyVolumeUsd: number;
  demoAvgLatencyMs: number;
  supportedMethods: PaymentMethodType[];
  scenarioNote: string;
}

export const GLOBAL_REGIONS: RegionNode[] = [
  {
    id: 'na',
    name: 'North America',
    hubCity: 'New York & Toronto',
    currency: 'USD',
    svgX: 210,
    svgY: 165,
    demoSharePercent: 38,
    demoMonthlyVolumeUsd: 1_840_000,
    demoAvgLatencyMs: 142,
    supportedMethods: ['card', 'bank_transfer', 'digital_wallet'],
    scenarioNote: 'SaaS subscriptions settled via domestic cards and ACH bank rails (illustrative sample).',
  },
  {
    id: 'eu',
    name: 'Western Europe',
    hubCity: 'Frankfurt & London',
    currency: 'EUR',
    svgX: 465,
    svgY: 140,
    demoSharePercent: 29,
    demoMonthlyVolumeUsd: 1_410_000,
    demoAvgLatencyMs: 158,
    supportedMethods: ['card', 'bank_transfer', 'digital_wallet', 'local_rail'],
    scenarioNote: 'B2B invoices collected via SEPA instant rails and localized Euro checkout flows.',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    hubCity: 'London',
    currency: 'GBP',
    svgX: 432,
    svgY: 128,
    demoSharePercent: 12,
    demoMonthlyVolumeUsd: 580_000,
    demoAvgLatencyMs: 136,
    supportedMethods: ['card', 'bank_transfer', 'digital_wallet'],
    scenarioNote: 'Sterling treasury collections paired with next-day Faster Payments payouts.',
  },
  {
    id: 'ea',
    name: 'East Africa',
    hubCity: 'Nairobi',
    currency: 'KES',
    svgX: 545,
    svgY: 255,
    demoSharePercent: 7,
    demoMonthlyVolumeUsd: 340_000,
    demoAvgLatencyMs: 215,
    supportedMethods: ['mobile_money', 'card', 'bank_transfer'],
    scenarioNote: 'Mobile money checkout and local disbursement demonstrations for regional merchants.',
  },
  {
    id: 'sea',
    name: 'Southeast Asia',
    hubCity: 'Singapore',
    currency: 'SGD',
    svgX: 720,
    svgY: 252,
    demoSharePercent: 9,
    demoMonthlyVolumeUsd: 435_000,
    demoAvgLatencyMs: 174,
    supportedMethods: ['card', 'digital_wallet', 'local_rail', 'bank_transfer'],
    scenarioNote: 'Multi-currency wallet acceptance and APAC marketplace vendor settlement.',
  },
  {
    id: 'jp',
    name: 'East Asia',
    hubCity: 'Tokyo',
    currency: 'JPY',
    svgX: 805,
    svgY: 168,
    demoSharePercent: 5,
    demoMonthlyVolumeUsd: 245_000,
    demoAvgLatencyMs: 166,
    supportedMethods: ['card', 'digital_wallet', 'bank_transfer'],
    scenarioNote: 'Zero-decimal Yen presentment and cross-border software licensing checkout.',
  },
];

export interface PaymentMethodCatalogItem {
  id: PaymentMethodType;
  label: string;
  settlementWindow: string;
  chargebackRisk: 'Low' | 'Moderate' | 'Minimal';
  sampleRegions: string[];
  description: string;
  flowDetail: string;
}

export const PAYMENT_METHOD_CATALOG: PaymentMethodCatalogItem[] = [
  {
    id: 'card',
    label: 'Global Cards',
    settlementWindow: 'T+1 to T+2 days (demo)',
    chargebackRisk: 'Moderate',
    sampleRegions: ['North America', 'Western Europe', 'United Kingdom', 'Southeast Asia', 'East Asia'],
    description: 'Credit and debit card networks with adaptive 3DS verification and dual-stage capture.',
    flowDetail: 'Tokenized credential -> Issuer authorization -> Clearing batch -> Merchant ledger',
  },
  {
    id: 'bank_transfer',
    label: 'Bank Transfers',
    settlementWindow: 'Same day to T+2 (demo)',
    chargebackRisk: 'Low',
    sampleRegions: ['North America', 'Western Europe', 'United Kingdom', 'Southeast Asia'],
    description: 'Direct account-to-account clearing (ACH, SEPA, Faster Payments style models) for larger B2B tickets.',
    flowDetail: 'Virtual account instructions -> Sender bank push -> Remittance match -> Settlement',
  },
  {
    id: 'digital_wallet',
    label: 'Digital Wallets',
    settlementWindow: 'T+1 day (demo)',
    chargebackRisk: 'Low',
    sampleRegions: ['North America', 'Western Europe', 'United Kingdom', 'Southeast Asia', 'East Asia'],
    description: 'Biometric one-tap wallet credentials reducing mobile checkout friction.',
    flowDetail: 'Device cryptographic token -> Wallet decrypt -> Rail authorization -> Instant receipt',
  },
  {
    id: 'mobile_money',
    label: 'Mobile Money',
    settlementWindow: 'Near-instant confirmation (demo)',
    chargebackRisk: 'Minimal',
    sampleRegions: ['East Africa'],
    description: 'Telecom-backed mobile wallets allowing immediate push-to-phone authorization in mobile-first markets.',
    flowDetail: 'Phone MSISDN prompt -> PIN confirmation -> Carrier ledger credit -> Webhook',
  },
  {
    id: 'local_rail',
    label: 'Regional Instant Rails',
    settlementWindow: 'Seconds to minutes (demo)',
    chargebackRisk: 'Minimal',
    sampleRegions: ['Western Europe', 'Southeast Asia'],
    description: 'QR-code and bank-redirect instant clearing rails configured per regional availability.',
    flowDetail: 'Dynamic QR / redirect -> Banking app approval -> Push confirmation -> Ledger credit',
  },
];
