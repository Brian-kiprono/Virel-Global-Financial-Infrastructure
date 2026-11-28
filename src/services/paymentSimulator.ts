import { CurrencyCode, PaymentMethodType, TransactionRecord } from '../types';
import { SAMPLE_FX_RATES_FROM_USD } from '../utils/format';

export type TestScenarioOutcome = 'approve' | 'decline' | 'requires_action' | 'error';

export interface DemoProductItem {
  id: string;
  name: string;
  subtitle: string;
  basePriceUsd: number;
  billingLabel: string;
}

export const DEMO_CHECKOUT_PRODUCTS: DemoProductItem[] = [
  {
    id: 'prod_core_infra',
    name: 'Virel Enterprise Telemetry Suite',
    subtitle: 'Annual workspace seat pack (15 operators)',
    basePriceUsd: 1490,
    billingLabel: 'One-time annual license (demo)',
  },
  {
    id: 'prod_global_kit',
    name: 'Cross-Border Settlement Starter Pack',
    subtitle: 'Multi-currency sandbox & ledger toolkit',
    basePriceUsd: 420,
    billingLabel: 'Single order (demo)',
  },
  {
    id: 'prod_audit_module',
    name: 'Sentinel Risk & Dispute Module',
    subtitle: 'Automated evidence & scoring ruleset',
    basePriceUsd: 780,
    billingLabel: 'Quarterly access (demo)',
  },
];

export const TEST_SCENARIO_PRESETS: {
  id: TestScenarioOutcome;
  label: string;
  testToken: string;
  description: string;
}[] = [
  {
    id: 'approve',
    label: 'Instant Approval',
    testToken: 'tok_demo_approve_4242',
    description: 'Simulates an authorized transaction that immediately creates a receipt and syncs to the dashboard.',
  },
  {
    id: 'requires_action',
    label: '3DS / Step-Up Challenge',
    testToken: 'tok_demo_3ds_3155',
    description: 'Pauses for a simulated bank authentication challenge before completing or failing.',
  },
  {
    id: 'decline',
    label: 'Issuer Decline',
    testToken: 'tok_demo_decline_0002',
    description: 'Simulates an insufficient_funds decline from the synthetic issuer.',
  },
  {
    id: 'error',
    label: 'Gateway Timeout Error',
    testToken: 'tok_demo_timeout_9999',
    description: 'Simulates a recoverable upstream connectivity error with safe idempotent retry.',
  },
];

export function buildSimulatedTransaction(params: {
  productName: string;
  amount: number;
  currency: CurrencyCode;
  customerName: string;
  customerEmail: string;
  region: string;
  paymentMethod: PaymentMethodType;
  methodLabel: string;
  status: 'succeeded' | 'failed';
}): TransactionRecord {
  const rate = SAMPLE_FX_RATES_FROM_USD[params.currency] ?? 1;
  const usdEquivalent = Number((params.amount / rate).toFixed(2));
  const feeAmount = Number((params.amount * 0.029 + (params.currency === 'JPY' ? 40 : 0.3)).toFixed(2));
  const netAmount = Number((params.amount - feeAmount).toFixed(2));
  const nowIso = new Date().toISOString();
  const suffix = Math.floor(2000 + Math.random() * 7999);

  return {
    id: `txn_sim_${suffix}`,
    reference: `VR-DEMO-${suffix}`,
    customerId: 'cus_sim_checkout',
    customerName: params.customerName,
    customerEmail: params.customerEmail,
    amount: params.amount,
    currency: params.currency,
    usdEquivalent,
    feeAmount,
    netAmount,
    status: params.status,
    paymentMethod: params.paymentMethod,
    methodLabel: `${params.methodLabel} (Synthetic Test)`,
    region: params.region,
    countryCode: params.currency === 'EUR' ? 'DE' : params.currency === 'GBP' ? 'GB' : params.currency === 'KES' ? 'KE' : params.currency === 'SGD' ? 'SG' : params.currency === 'JPY' ? 'JP' : 'US',
    createdAt: nowIso,
    description: `${params.productName} — Interactive Checkout Demo`,
    riskScore: params.status === 'succeeded' ? 12 : 68,
    refundedAmount: 0,
    timeline: [
      {
        label: 'Checkout session initialized',
        timestamp: nowIso,
        detail: 'Synthetic test payload validated locally',
      },
      {
        label: params.status === 'succeeded' ? 'Authorized & captured (Demo)' : 'Declined by test preset',
        timestamp: nowIso,
        detail:
          params.status === 'succeeded'
            ? 'Added to local merchant ledger simulation'
            : 'Simulated issuer decline: insufficient_funds',
      },
    ],
    metadata: {
      source: 'interactive_payment_demo',
      simulated: 'true',
      product: params.productName,
    },
  };
}
