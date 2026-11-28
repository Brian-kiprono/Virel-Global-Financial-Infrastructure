export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'SGD' | 'JPY' | 'KES';

export type DateRangePreset = '7d' | '30d' | '90d' | 'custom';

export type PaymentMethodType =
  | 'card'
  | 'bank_transfer'
  | 'digital_wallet'
  | 'mobile_money'
  | 'local_rail';

export type TransactionStatus =
  | 'succeeded'
  | 'pending'
  | 'failed'
  | 'refunded'
  | 'requires_action';

export type PayoutStatus = 'completed' | 'in_transit' | 'scheduled';

export type SubscriptionStatus = 'active' | 'past_due' | 'trialing' | 'canceled';

export type DisputeStatus = 'needs_response' | 'under_review' | 'won' | 'lost';

export interface ProductSpec {
  slug: string;
  name: string;
  category: 'Accept' | 'Disburse & Treasury' | 'Intelligence & Protection';
  shortTagline: string;
  summary: string;
  description: string;
  benefits: string[];
  features: { title: string; detail: string }[];
  technicalSpecs: { label: string; value: string }[];
  architectureStages: { stage: string; role: string; note: string }[];
  useCases: { sector: string; scenario: string }[];
  codeExample: {
    language: 'typescript' | 'python' | 'curl';
    snippet: string;
  };
  faqs: { question: string; answer: string }[];
}

export interface PricingPlan {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  audience: string;
  monthlyFeeUsd: number | null;
  domesticRatePercent: number;
  fixedFeeUsd: number;
  internationalAddPercent: number;
  fxSpreadPercent: number;
  payoutFeeNote: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface TransactionRecord {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: CurrencyCode;
  usdEquivalent: number;
  feeAmount: number;
  netAmount: number;
  status: TransactionStatus;
  paymentMethod: PaymentMethodType;
  methodLabel: string;
  region: string;
  countryCode: string;
  createdAt: string;
  description: string;
  riskScore: number;
  refundedAmount: number;
  timeline: { label: string; timestamp: string; detail: string }[];
  metadata: Record<string, string>;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  region: string;
  currency: CurrencyCode;
  totalSpentUsd: number;
  transactionCount: number;
  status: 'active' | 'review' | 'inactive';
  createdAt: string;
  defaultMethod: string;
}

export interface PayoutRecord {
  id: string;
  reference: string;
  amount: number;
  currency: CurrencyCode;
  destinationBank: string;
  destinationLast4: string;
  status: PayoutStatus;
  initiatedAt: string;
  estimatedArrival: string;
  feeUsd: number;
  isSimulated?: boolean;
}

export interface SubscriptionRecord {
  id: string;
  customerId: string;
  customerName: string;
  planName: string;
  amount: number;
  currency: CurrencyCode;
  interval: 'month' | 'year';
  status: SubscriptionStatus;
  nextBillingDate: string;
  startedAt: string;
}

export interface DisputeRecord {
  id: string;
  transactionId: string;
  transactionRef: string;
  customerName: string;
  amount: number;
  currency: CurrencyCode;
  reason: string;
  status: DisputeStatus;
  dueDate: string;
  createdAt: string;
  evidenceChecklist: {
    id: string;
    label: string;
    completed: boolean;
  }[];
}

export interface WebhookEndpoint {
  id: string;
  url: string;
  events: string[];
  enabled: boolean;
  createdAt: string;
  signingSecretPreview: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Finance Operations' | 'Developer' | 'Analyst';
  lastActive: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  category: 'payment' | 'payout' | 'security' | 'dispute';
}

export interface DocSection {
  id: string;
  title: string;
  group: 'Start Here' | 'Core Resources' | 'Operations & Safety';
  summary: string;
  bodyParagraphs: string[];
  callouts?: { tone: 'info' | 'warning'; title: string; text: string }[];
  parameters?: { name: string; type: string; required: boolean; description: string }[];
  endpointBadge?: { method: 'GET' | 'POST' | 'DELETE'; path: string };
  examples: {
    typescript: string;
    javascript: string;
    python: string;
    curl: string;
  };
  sampleResponse: string;
}

export interface ApiEndpointSpec {
  id: string;
  name: string;
  method: 'GET' | 'POST' | 'DELETE';
  path: string;
  description: string;
  defaultParams: Record<string, string | number | boolean>;
  defaultBody?: Record<string, unknown>;
}

export type CheckoutSimState =
  | 'initial'
  | 'customer_entered'
  | 'method_selected'
  | 'processing'
  | 'succeeded'
  | 'declined'
  | 'requires_action'
  | 'error';
