import { ProductSpec } from '../types';

export const PRODUCTS: ProductSpec[] = [
  {
    slug: 'online-payments',
    name: 'Virel Acquire',
    category: 'Accept',
    shortTagline: 'Unified card & alternative rail acceptance',
    summary:
      'Accept cards, digital wallets, and regional bank transfers through a single payment intent lifecycle with deterministic state transitions.',
    description:
      'Virel Acquire normalizes dozens of payment rail nuances into a single predictable PaymentIntent state machine. Intelligent routing rules help minimize soft declines while keeping checkout latency low across web and mobile surfaces.',
    benefits: [
      'Single API integration across cards, bank rails, and digital wallets',
      'Adaptive retry orchestration for transient issuer declines (simulated demo logic)',
      'Real-time webhook state transitions for authorization, capture, and settlement',
    ],
    features: [
      {
        title: 'Dual-stage or instant capture',
        detail: 'Authorize funds at checkout and capture upon fulfillment, or settle immediately for digital goods.',
      },
      {
        title: 'Idempotent request protection',
        detail: 'Safely retry network requests without risking duplicate customer charges.',
      },
      {
        title: 'Network token lifecycle',
        detail: 'Designed to keep stored payment credentials synchronized across card re-issuances.',
      },
      {
        title: 'Multi-currency presentment',
        detail: 'Display local prices at checkout while consolidating reporting in your ledger currency.',
      },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'payment_intents' },
      { label: 'Idempotency Window', value: '24 hours (demo spec)' },
      { label: 'Auth Protocol', value: 'Bearer API Key + HMAC Webhooks' },
      { label: 'Supported Demo Rails', value: 'Cards, Wallets, Bank, Mobile Money' },
    ],
    architectureStages: [
      { stage: '1. Intent Creation', role: 'Merchant Server', note: 'Creates PaymentIntent with amount, currency, and idempotency key.' },
      { stage: '2. Credential Tokenization', role: 'Client SDK', note: 'Collects payment method in isolated UI without exposing raw details to merchant server.' },
      { stage: '3. Rail Routing', role: 'Virel Engine', note: 'Selects optimal regional acquirer or local payment rail.' },
      { stage: '4. Ledger Settlement', role: 'Virel Ledger', note: 'Records balanced debit/credit entries and emits signed webhook.' },
    ],
    useCases: [
      { sector: 'B2B SaaS Platforms', scenario: 'Accept international corporate cards and SEPA transfers from one checkout flow.' },
      { sector: 'Global Marketplaces', scenario: 'Capture funds cleanly before releasing payouts to verified sellers.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `// Demonstration SDK pattern — simulated endpoint
const intent = await virel.paymentIntents.create({
  amount: 24900,
  currency: 'USD',
  payment_method_types: ['card', 'bank_transfer'],
  capture_method: 'automatic',
  metadata: { order_ref: 'ORD-9041' },
});`,
    },
    faqs: [
      {
        question: 'Does this demonstration process real credit cards?',
        answer: 'No. All payment flows in this portal run against a deterministic local simulation engine using clearly labeled synthetic test scenarios.',
      },
      {
        question: 'Can I test 3D Secure and decline scenarios?',
        answer: 'Yes. Visit the Interactive Checkout Demo to trigger Success, Declined, Additional Action (3DS), and Network Error states.',
      },
    ],
  },
  {
    slug: 'global-collections',
    name: 'Virel Mesh Accounts',
    category: 'Accept',
    shortTagline: 'Multi-currency virtual collection accounts',
    summary:
      'Receive local bank transfers in major currencies with dedicated virtual account routing references and automated reconciliation.',
    description:
      'Virel Mesh Accounts let international businesses present local settlement instructions to B2B buyers in North America, Europe, the UK, and Singapore without opening fragmented regional subsidiaries.',
    benefits: [
      'Reduce cross-border wire friction for enterprise invoice payers',
      'Automatic invoice-to-transfer matching via structured reference codes',
      'Hold collected balances in native currency or sweep into treasury',
    ],
    features: [
      { title: 'Regional IBAN & routing simulation', detail: 'Generate unique virtual account coordinates per customer or invoice.' },
      { title: 'Structured remittance parsing', detail: 'Automatically reconcile partial and batch invoice wires.' },
      { title: 'Configurable sweep rules', detail: 'Route incoming funds directly into USD, EUR, or GBP ledger buckets.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'collection_accounts' },
      { label: 'Sample Currencies', value: 'USD, EUR, GBP, SGD' },
      { label: 'Reconciliation', value: 'Automated webhook + ledger match' },
      { label: 'Availability', value: 'Illustrative demo corridors' },
    ],
    architectureStages: [
      { stage: '1. Virtual Account Issue', role: 'Treasury API', note: 'Assigns regional routing details to a merchant customer.' },
      { stage: '2. Local Rail Transfer', role: 'Buyer Bank', note: 'Buyer sends domestic transfer in local currency.' },
      { stage: '3. Remittance Match', role: 'Virel Parser', note: 'Matches sender metadata against open receivable.' },
      { stage: '4. Balance Credit', role: 'Merchant Ledger', note: 'Credits multi-currency balance and notifies ERP.' },
    ],
    useCases: [
      { sector: 'Enterprise Wholesale', scenario: 'Receive $50k+ wire invoices without card processing percentage fees.' },
      { sector: 'Cross-Border Agencies', scenario: 'Bill European clients in EUR and UK clients in GBP seamlessly.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const account = await virel.collectionAccounts.create({
  currency: 'EUR',
  customer_id: 'cus_demo_8821',
  reference_prefix: 'INV-EU',
});`,
    },
    faqs: [
      {
        question: 'Are the regional bank corridors live banking rails?',
        answer: 'In this frontend environment, corridors and settlement timings are illustrative demonstrations only.',
      },
    ],
  },
  {
    slug: 'payouts',
    name: 'Virel Disburse',
    category: 'Disburse & Treasury',
    shortTagline: 'Automated global seller & vendor payouts',
    summary:
      'Programmatically distribute funds to bank accounts, wallets, and regional payout rails with batch scheduling and balance safeguards.',
    description:
      'Virel Disburse automates outbound settlements to suppliers, marketplace vendors, and contractors. Built-in balance checks and dual-approval simulation controls keep treasury operations auditable.',
    benefits: [
      'Schedule recurring or on-demand disbursements from available balances',
      'Track every payout stage from queued to in-transit to settled',
      'Consolidated fee breakdown and exportable settlement statements',
    ],
    features: [
      { title: 'Batch payout orchestration', detail: 'Dispatch hundreds of vendor disbursements in a single idempotent request.' },
      { title: 'Arrival time estimates', detail: 'Surface clear corridor settlement windows before confirming payout execution.' },
      { title: 'Negative balance protection', detail: 'Prevent outbound transfers when reserve thresholds are active.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'payouts' },
      { label: 'Batch Limit', value: 'Up to 500 items per demo batch' },
      { label: 'Settlement Tracking', value: 'queued -> in_transit -> completed' },
      { label: 'Export Format', value: 'CSV & JSON ledger logs' },
    ],
    architectureStages: [
      { stage: '1. Balance Verification', role: 'Ledger Guard', note: 'Verifies available cleared balance exceeds payout + fee.' },
      { stage: '2. Compliance Screen', role: 'Policy Engine', note: 'Runs recipient formatting and threshold checks.' },
      { stage: '3. Rail Dispatch', role: 'Clearing Router', note: 'Submits transfer instruction to destination rail.' },
      { stage: '4. Arrival Confirmation', role: 'Settlement Feed', note: 'Updates status to completed and logs bank trace ID.' },
    ],
    useCases: [
      { sector: 'Two-Sided Marketplaces', scenario: 'Settle weekly earnings to independent creators across multiple currencies.' },
      { sector: 'Global Payroll Ops', scenario: 'Disburse contractor retainers with transparent FX conversion previews.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const payout = await virel.payouts.create({
  amount: 425000,
  currency: 'USD',
  destination: 'ba_demo_chase_4419',
  statement_descriptor: 'VIREL SETTLEMENT',
});`,
    },
    faqs: [
      {
        question: 'Does requesting a payout in the dashboard transfer real money?',
        answer: 'No. Requesting a payout in the dashboard runs a local state simulation and labels the entry as a demonstration payout.',
      },
    ],
  },
  {
    slug: 'recurring-billing',
    name: 'Virel Cadence',
    category: 'Accept',
    shortTagline: 'Flexible recurring billing & smart invoicing',
    summary:
      'Automate monthly, annual, and metered billing cycles with proration, dunning schedules, and customer invoice portals.',
    description:
      'Virel Cadence powers predictable recurring revenue. Configure flat-rate seats, tiered usage brackets, or hybrid retainers while keeping invoice lifecycles synchronized with your product access controls.',
    benefits: [
      'Support flat, tiered, and usage-based billing schedules',
      'Automated invoice generation with line-item tax and discount clarity',
      'Built-in dunning retry timeline to recover involuntary churn',
    ],
    features: [
      { title: 'Prorated mid-cycle upgrades', detail: 'Automatically calculate credit and charge deltas when customers change tiers.' },
      { title: 'Trial & grace periods', detail: 'Configure conversion workflows without manual spreadsheet tracking.' },
      { title: 'Invoice state webhooks', detail: 'React immediately when invoices move from draft to open, paid, or past_due.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'invoices & billing_cycles' },
      { label: 'Intervals', value: 'Day, Week, Month, Year' },
      { label: 'Proration', value: 'Second-accurate calculation' },
      { label: 'Dunning Windows', value: 'Configurable 3-step schedule' },
    ],
    architectureStages: [
      { stage: '1. Schedule Trigger', role: 'Cadence Clock', note: 'Detects billing anchor date for active subscription.' },
      { stage: '2. Usage Aggregation', role: 'Meter Engine', note: 'Sums reported usage events for the period.' },
      { stage: '3. Invoice Finalization', role: 'Billing Core', note: 'Generates immutable PDF/JSON invoice snapshot.' },
      { stage: '4. Collection Attempt', role: 'Virel Acquire', note: 'Attempts default payment method or sends hosted pay link.' },
    ],
    useCases: [
      { sector: 'Developer Infrastructure', scenario: 'Combine a $99 monthly platform base with metered API call overages.' },
      { sector: 'Enterprise Software', scenario: 'Send net-30 invoices with embedded bank transfer instructions.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const invoice = await virel.invoices.create({
  customer: 'cus_demo_104',
  collection_method: 'charge_automatically',
  days_until_due: 14,
});`,
    },
    faqs: [
      {
        question: 'Can I inspect and cancel sample subscriptions in the dashboard?',
        answer: 'Yes. The Dashboard Billing & Subscriptions view lets you inspect upcoming invoices and run cancellation demonstrations.',
      },
    ],
  },
  {
    slug: 'subscription-management',
    name: 'Virel Entitlements',
    category: 'Accept',
    shortTagline: 'Plan catalogs, trials & customer lifecycle control',
    summary:
      'Manage customer plans, seat quantities, pauses, and self-serve cancellation flows from a single source of truth.',
    description:
      'Virel Entitlements pairs cleanly with Cadence to control what features a tenant can access at every moment of their lifecycle—handling upgrades, pauses, downgrades, and retention offers cleanly.',
    benefits: [
      'Decouple pricing experiments from application authorization code',
      'Instant seat-count adjustments with transparent billing previews',
      'Structured pause and cancellation states for retention analytics',
    ],
    features: [
      { title: 'Versioned price catalogs', detail: 'Grandfather legacy customer cohorts while launching updated pricing tiers.' },
      { title: 'Lifecycle state machine', detail: 'Clean transitions across trialing, active, past_due, paused, and canceled.' },
      { title: 'Customer portal controls', detail: 'Let buyers update payment methods and download past receipts.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'subscriptions' },
      { label: 'Plan Versioning', value: 'Immutable price IDs' },
      { label: 'Lifecycle Hooks', value: 'subscription.updated / deleted' },
      { label: 'Seat Sync', value: 'Real-time quantity updates' },
    ],
    architectureStages: [
      { stage: '1. Plan Selection', role: 'Catalog API', note: 'Customer picks tier and billing cadence.' },
      { stage: '2. Entitlement Grant', role: 'Access Sync', note: 'Provisions plan quotas inside merchant application.' },
      { stage: '3. Mid-Term Change', role: 'Mutation Engine', note: 'Applies seat or tier upgrades with instant preview.' },
      { stage: '4. Renewal or Cancel', role: 'Lifecycle Store', note: 'Records end-of-period cancellation or renewal.' },
    ],
    useCases: [
      { sector: 'Collaborative SaaS', scenario: 'Adjust seat counts dynamically as customer teams onboard new members.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const sub = await virel.subscriptions.create({
  customer: 'cus_demo_104',
  items: [{ price: 'price_growth_monthly', quantity: 12 }],
  trial_period_days: 14,
});`,
    },
    faqs: [
      {
        question: 'How does it differ from Recurring Billing?',
        answer: 'Cadence handles invoice math and collection retries, while Entitlements manages plan catalogs, seat counts, trials, and customer tier states.',
      },
    ],
  },
  {
    slug: 'currency-conversion',
    name: 'Virel FX Desk',
    category: 'Disburse & Treasury',
    shortTagline: 'Transparent multi-currency conversion & treasury',
    summary:
      'Convert balances across major global currencies with transparent fee visibility and clearly quoted sample conversion rates.',
    description:
      'Virel FX Desk helps global finance teams minimize unnecessary double conversions. Hold settled revenues in local currencies or convert on demand with full spread transparency.',
    benefits: [
      'Eliminate opaque bank markups with explicit spread breakdowns',
      'Preview conversion outcomes before committing balance transfers',
      'Centralize multi-currency reporting in your primary functional currency',
    ],
    features: [
      { title: 'Interactive conversion simulator', detail: 'Inspect sample cross-currency calculations across USD, EUR, GBP, SGD, JPY, and KES.' },
      { title: 'Like-for-like settlement', detail: 'Avoid forced conversion when collecting and paying out in the same currency.' },
      { title: 'Treasury ledger audit trail', detail: 'Every conversion records exact source, target, illustrative rate, and fee.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'fx_quotes & conversions' },
      { label: 'Sample Pairs', value: '30 currency pairs (demo)' },
      { label: 'Rate Clarity', value: 'Mid-market + transparent spread' },
      { label: 'Quote Lock', value: 'Illustrative 60s preview' },
    ],
    architectureStages: [
      { stage: '1. Quote Request', role: 'FX Engine', note: 'Generates sample conversion rate and transparent fee breakdown.' },
      { stage: '2. Source Debit', role: 'Treasury Ledger', note: 'Debits source currency balance atomically.' },
      { stage: '3. Target Credit', role: 'Treasury Ledger', note: 'Credits target currency balance for immediate payout.' },
      { stage: '4. Audit Entry', role: 'Reporting Core', note: 'Logs FX gain/loss metadata for accounting export.' },
    ],
    useCases: [
      { sector: 'Cross-Border Treasury', scenario: 'Collect EUR from European subscribers and convert selectively for USD operations.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `// Illustrative demo FX quote request
const quote = await virel.fx.createQuote({
  source_currency: 'EUR',
  target_currency: 'USD',
  source_amount: 1000000,
});`,
    },
    faqs: [
      {
        question: 'Are exchange rates shown on this site live market quotes?',
        answer: 'No. All rates displayed across Virel are clearly labeled illustrative sample rates for product demonstration purposes.',
      },
    ],
  },
  {
    slug: 'financial-reporting',
    name: 'Virel LedgerSight',
    category: 'Intelligence & Protection',
    shortTagline: 'Reconciliation-ready analytics & CSV reporting',
    summary:
      'Turn payment events, fees, refunds, and payouts into clean financial statements with instant period comparisons and CSV exports.',
    description:
      'Virel LedgerSight bridges product telemetry and accounting discipline. Explore gross volume, net revenue, fee ratios, and settlement batches across 7-day, 30-day, and 90-day windows.',
    benefits: [
      'Real-time synchronization between payment events and ledger summaries',
      'One-click CSV export for revenue, transaction, payout, and refund datasets',
      'Period-over-period variance tracking across currencies and regions',
    ],
    features: [
      { title: 'Interactive Recharts suite', detail: 'Inspect volume, success rates, method mix, and refund trends dynamically.' },
      { title: 'Immutable transaction timelines', detail: 'Audit every status change from intent creation to settlement.' },
      { title: 'RFC-4180 CSV exporter', detail: 'Download clean spreadsheets directly from the Dashboard Reports workspace.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'reports & balance_transactions' },
      { label: 'Export Formats', value: 'CSV (live in demo), JSON' },
      { label: 'Time Windows', value: '7d, 30d, 90d, Custom' },
      { label: 'Precision', value: 'Tabular numeric alignment' },
    ],
    architectureStages: [
      { stage: '1. Event Ingestion', role: 'Ledger Stream', note: 'Captures charges, fees, refunds, and disputes.' },
      { stage: '2. Aggregation', role: 'Analytics Store', note: 'Computes daily rollups across currencies and methods.' },
      { stage: '3. Visual Exploration', role: 'Dashboard UI', note: 'Renders accessible interactive time-series charts.' },
      { stage: '4. CSV Generation', role: 'Export Engine', note: 'Produces reconciliation-ready tabular exports.' },
    ],
    useCases: [
      { sector: 'Finance & Controllership', scenario: 'Close monthly books rapidly with pre-reconciled gross-to-net fee breakdowns.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const report = await virel.reports.create({
  report_type: 'balance_summary_v1',
  interval_start: '2026-11-01',
  interval_end: '2026-11-28',
});`,
    },
    faqs: [
      {
        question: 'Can I download CSV reports right now?',
        answer: 'Yes. Open the Merchant Dashboard and navigate to Reports to generate and download real CSV files from the demonstration dataset.',
      },
    ],
  },
  {
    slug: 'fraud-prevention',
    name: 'Virel Sentinel',
    category: 'Intelligence & Protection',
    shortTagline: 'Transparent risk scoring & dispute workflows',
    summary:
      'Evaluate transaction risk signals, configure review thresholds, and organize chargeback evidence cleanly from one workspace.',
    description:
      'Virel Sentinel provides layered fraud visibility without black-box surprises. Every transaction carries transparent risk telemetry, velocity checks, and structured dispute evidence checklists.',
    benefits: [
      'Inspect transaction risk scores alongside payment metadata',
      'Trigger step-up verification (3DS simulation) only when risk warrants',
      'Track open disputes with structured evidence checklists and deadlines',
    ],
    features: [
      { title: 'Explainable risk scoring', detail: 'Review velocity, geo-mismatch, and amount anomaly factors per transaction.' },
      { title: 'Adaptive 3DS orchestration', detail: 'Balance checkout conversion against strong customer authentication triggers.' },
      { title: 'Dispute evidence builder', detail: 'Track proof-of-delivery, billing confirmation, and correspondence status.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'risk_assessments & disputes' },
      { label: 'Score Scale', value: '0–100 illustrative index' },
      { label: 'Action Triggers', value: 'Allow, Step-Up Auth, Block' },
      { label: 'Auditability', value: 'Full rule match history' },
    ],
    architectureStages: [
      { stage: '1. Signal Collection', role: 'Checkout Context', note: 'Evaluates order velocity, currency, and billing match.' },
      { stage: '2. Policy Evaluation', role: 'Sentinel Rules', note: 'Computes transparent risk score before authorization.' },
      { stage: '3. Dynamic Challenge', role: '3DS Handler', note: 'Requests additional verification when risk exceeds threshold.' },
      { stage: '4. Dispute Defense', role: 'Dispute Desk', note: 'Compiles transaction timeline and evidence checklist.' },
    ],
    useCases: [
      { sector: 'High-Ticket Digital Goods', scenario: 'Prevent card testing while keeping legitimate international checkouts effortless.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const assessment = await virel.risk.evaluate({
  payment_intent: 'pi_demo_9912',
  signals: { ip_country: 'DE', billing_country: 'DE' },
});`,
    },
    faqs: [
      {
        question: 'Does Virel Sentinel claim PCI DSS or regulatory certification?',
        answer: 'No. We explicitly distinguish implemented frontend demonstration security practices from commercial production certifications.',
      },
    ],
  },
  {
    slug: 'payment-links',
    name: 'Virel DirectLink',
    category: 'Accept',
    shortTagline: 'Zero-code shareable checkout links',
    summary:
      'Create hosted payment links for invoices, consulting retainers, or product launches in seconds—no frontend integration required.',
    description:
      'Virel DirectLink lets operations and sales teams generate branded, currency-aware checkout URLs directly from their workflow, sharing them via email, invoice PDFs, or messaging.',
    benefits: [
      'Launch payment collection before writing a single line of frontend code',
      'Support fixed amounts, quantity selectors, or custom invoice payments',
      'Track link conversion and completed receipts inside the merchant dashboard',
    ],
    features: [
      { title: 'Pre-configured currency & tax options', detail: 'Lock link currency or let international customers preview local pricing.' },
      { title: 'Automatic receipt dispatch', detail: 'Generate clean transaction references immediately on completion.' },
      { title: 'Expiration & single-use controls', detail: 'Deactivate links automatically after settlement or deadline.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'payment_links' },
      { label: 'Integration Effort', value: 'Zero frontend code' },
      { label: 'Hosted Flow', value: 'Same engine as Payment Demo' },
      { label: 'Completion Hook', value: 'checkout.session.completed' },
    ],
    architectureStages: [
      { stage: '1. Link Configuration', role: 'Merchant Ops', note: 'Defines item, currency, and optional expiration.' },
      { stage: '2. Customer Visit', role: 'Hosted Checkout', note: 'Renders responsive Virel checkout with order summary.' },
      { stage: '3. Payment Execution', role: 'Virel Acquire', note: 'Processes selected method and handles confirmation.' },
      { stage: '4. Dashboard Sync', role: 'Merchant Ledger', note: 'Records transaction and receipt instantly.' },
    ],
    useCases: [
      { sector: 'B2B Advisory & Services', scenario: 'Send a single structured checkout link alongside an engagement letter.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `const link = await virel.paymentLinks.create({
  line_items: [{ price: 'price_retainer_q4', quantity: 1 }],
  after_completion: { type: 'receipt' },
});`,
    },
    faqs: [
      {
        question: 'Can I experience the hosted checkout flow?',
        answer: 'Yes. The Interactive Payment Demo showcases the complete multi-currency hosted checkout experience.',
      },
    ],
  },
  {
    slug: 'checkout-infrastructure',
    name: 'Virel Elements',
    category: 'Accept',
    shortTagline: 'Composable UI components for custom checkouts',
    summary:
      'Embed accessible, keyboard-navigable payment inputs, address validation, and dynamic method selectors directly into your product.',
    description:
      'Virel Elements gives engineering teams granular control over checkout layout and brand styling while preserving strict separation between sensitive input handling and merchant application state.',
    benefits: [
      'Adapt payment method options dynamically based on buyer region and currency',
      'Accessible keyboard navigation, clear validation states, and reduced-motion support',
      'Consistent behavior across desktop, tablet, and mobile viewports',
    ],
    features: [
      { title: 'Adaptive method tabs', detail: 'Surface Cards, Wallets, Bank Transfers, or Mobile Money per configured region.' },
      { title: 'Built-in 3DS modal & state machine', detail: 'Handle additional authentication steps cleanly without page reloads.' },
      { title: 'Zero-card-storage architecture', detail: 'Demonstrates safe tokenized input handling patterns.' },
    ],
    technicalSpecs: [
      { label: 'Core Resource', value: 'checkout_sessions' },
      { label: 'Accessibility', value: 'WCAG AA focus & ARIA states' },
      { label: 'Validation', value: 'Zod schema + inline errors' },
      { label: 'Framework', value: 'React / TypeScript component SDK' },
    ],
    architectureStages: [
      { stage: '1. Session Mount', role: 'Virel Elements', note: 'Fetches allowed payment methods for currency & region.' },
      { stage: '2. Input Validation', role: 'Client Guard', note: 'Validates billing fields and test scenario selection.' },
      { stage: '3. Token Confirmation', role: 'Simulated Vault', note: 'Submits tokenized confirmation to PaymentIntent.' },
      { stage: '4. Receipt Render', role: 'Merchant App', note: 'Displays confirmation receipt or clear recovery prompt.' },
    ],
    useCases: [
      { sector: 'Custom Web Applications', scenario: 'Embed multi-currency checkout directly inside an existing SaaS onboarding wizard.' },
    ],
    codeExample: {
      language: 'typescript',
      snippet: `<VirelCheckoutProvider clientSecret={intent.client_secret}>
  <VirelPaymentElement
    supportedMethods={['card', 'digital_wallet', 'bank_transfer']}
    onComplete={(result) => navigate('/receipt/' + result.id)}
  />
</VirelCheckoutProvider>`,
    },
    faqs: [
      {
        question: 'Can I test every checkout state interactively?',
        answer: 'Yes. Open the Payment Demo page to step through all 8 states including customer entry, processing, success, decline, 3DS action, and error.',
      },
    ],
  },
];
