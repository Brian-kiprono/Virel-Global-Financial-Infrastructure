import { ApiEndpointSpec, DocSection } from '../types';

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    group: 'Start Here',
    summary:
      'Architecture overview of the Virel programmable payments API, resource model, and local simulation sandbox.',
    bodyParagraphs: [
      'The Virel API is organized around predictable REST resources, JSON payloads, standard HTTP status codes, and idempotent write operations. Every endpoint demonstrated in this portal operates against a local simulation engine so developers can inspect request/response structures safely without moving real funds.',
      'Across Virel, money movement is modeled as balanced ledger events: PaymentIntents orchestrate collection, Payouts move cleared funds to external bank destinations, and Webhooks deliver signed asynchronous state transitions to your server.',
    ],
    callouts: [
      {
        tone: 'info',
        title: 'Simulated API Environment Notice',
        text: 'All endpoints (e.g. https://api.virel-demo.invalid/v1/*) and responses shown in this portal are local demonstrations. No external financial processing occurs.',
      },
    ],
    examples: {
      typescript: `import { VirelClient } from '@virel/sdk';

const virel = new VirelClient({
  apiKey: process.env.VIREL_DEMO_KEY!, // Server-side only
  environment: 'sandbox',
});

const status = await virel.system.ping();`,
      javascript: `const { VirelClient } = require('@virel/sdk');

const virel = new VirelClient({
  apiKey: process.env.VIREL_DEMO_KEY,
  environment: 'sandbox',
});`,
      python: `import os
import virel

client = virel.Client(
    api_key=os.environ["VIREL_DEMO_KEY"],
    environment="sandbox"
)`,
      curl: `# Simulated demonstration endpoint
curl -X GET https://api.virel-demo.invalid/v1/health \\
  -H "Authorization: Bearer vk_demo_sample_001"`,
    },
    sampleResponse: `{
  "object": "system_status",
  "environment": "demo_sandbox",
  "api_version": "2026-11-01",
  "simulated": true
}`,
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    group: 'Start Here',
    summary:
      'Install the SDK, initialize your client on the server, and execute your first simulated PaymentIntent.',
    bodyParagraphs: [
      'Start by installing the Virel TypeScript or Python package in your backend service. Never embed secret API keys inside browser bundles, mobile binaries, or public repositories.',
      'Creating a PaymentIntent returns a client_secret token that your frontend checkout interface uses to confirm the payment method safely while keeping order pricing authoritative on your server.',
    ],
    parameters: [
      { name: 'amount', type: 'integer', required: true, description: 'Amount in smallest currency unit (e.g. 2500 for $25.00 USD).' },
      { name: 'currency', type: 'string', required: true, description: 'Three-letter ISO currency code such as USD, EUR, GBP, SGD, JPY, or KES.' },
      { name: 'customer', type: 'string', required: false, description: 'Optional Virel Customer ID (cus_demo_*) to associate the payment.' },
    ],
    examples: {
      typescript: `const intent = await virel.paymentIntents.create({
  amount: 4900,
  currency: 'USD',
  payment_method_types: ['card', 'digital_wallet'],
  description: 'Virel Growth Plan — Monthly',
});`,
      javascript: `const intent = await virel.paymentIntents.create({
  amount: 4900,
  currency: 'USD',
  payment_method_types: ['card', 'digital_wallet'],
});`,
      python: `intent = client.payment_intents.create(
    amount=4900,
    currency="USD",
    payment_method_types=["card", "digital_wallet"],
)`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/payment_intents \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 4900, "currency": "USD"}'`,
    },
    sampleResponse: `{
  "id": "pi_demo_88241",
  "object": "payment_intent",
  "amount": 4900,
  "currency": "USD",
  "status": "requires_payment_method",
  "client_secret": "pi_demo_88241_secret_demoOnly",
  "simulated": true
}`,
  },
  {
    id: 'authentication',
    title: 'Authentication',
    group: 'Start Here',
    summary:
      'Authenticate server-to-server requests using HTTP Bearer credentials over TLS.',
    bodyParagraphs: [
      'Virel authenticates API requests via the Authorization header using Bearer token syntax. Requests lacking valid credentials or sent over unencrypted HTTP are rejected with HTTP 401 Unauthorized.',
      'All credentials displayed in this demonstration interface are non-functional sample placeholders prefixed with pk_demo_ or vk_demo_ to prevent confusion with live production secrets.',
    ],
    callouts: [
      {
        tone: 'warning',
        title: 'Keep Secret Credentials Server-Side',
        text: 'Never store or transmit secret keys in frontend React code. Use publishable demo tokens on the client and keep privileged keys inside server environment variables.',
      },
    ],
    examples: {
      typescript: `// Always read credentials from server environment variables
const apiKey = process.env.VIREL_SECRET_KEY;
if (!apiKey) throw new Error('Missing server API credential');`,
      javascript: `const headers = {
  Authorization: \`Bearer \${process.env.VIREL_SECRET_KEY}\`,
  'Virel-Version': '2026-11-01',
};`,
      python: `headers = {
    "Authorization": f"Bearer {os.environ['VIREL_SECRET_KEY']}",
    "Virel-Version": "2026-11-01",
}`,
      curl: `curl https://api.virel-demo.invalid/v1/customers \\
  -H "Authorization: Bearer vk_demo_sample_001"`,
    },
    sampleResponse: `{
  "authenticated": true,
  "key_scope": "demo_sandbox_read_write",
  "tls_required": true
}`,
  },
  {
    id: 'api-keys',
    title: 'API Keys',
    group: 'Start Here',
    summary:
      'Understand publishable client tokens, restricted server keys, and safe credential rotation.',
    bodyParagraphs: [
      'Virel separates credentials by privilege boundary. Publishable keys (pk_demo_*) only initialize client checkout components and cannot list customers, issue refunds, or trigger payouts.',
      'Restricted server keys allow granular permissions—for instance, granting your analytics worker read-only access to reports while blocking write access to disbursements.',
    ],
    examples: {
      typescript: `// Client-side: safe publishable demo identifier only
export const VIREL_PUBLIC_TOKEN = 'pk_demo_virel_sandbox_99201';`,
      javascript: `const publishableKey = 'pk_demo_virel_sandbox_99201';`,
      python: `# Server-side restricted key usage
client = virel.Client(api_key=os.environ["VIREL_RESTRICTED_REPORTS_KEY"])`,
      curl: `# Key inspection header preview (demo)
curl https://api.virel-demo.invalid/v1/api_keys/current \\
  -H "Authorization: Bearer vk_demo_sample_001"`,
    },
    sampleResponse: `{
  "id": "key_demo_01",
  "type": "restricted_demo",
  "scopes": ["payment_intents:write", "reports:read"],
  "last_rotated": "2026-11-01T00:00:00Z"
}`,
  },
  {
    id: 'customers',
    title: 'Customers',
    group: 'Core Resources',
    summary:
      'Create, list, and manage customer profiles to track multi-currency spend and recurring billing.',
    bodyParagraphs: [
      'Customer objects consolidate billing identity, default settlement currency, saved payment tokens, and historical payment receipts under a single identifier (cus_demo_*).',
      'Linking transactions to a Customer enables consolidated spend reporting, subscription renewals, and simplified dispute evidence assembly.',
    ],
    endpointBadge: { method: 'POST', path: '/v1/customers' },
    parameters: [
      { name: 'name', type: 'string', required: true, description: 'Full legal or contact name for the customer.' },
      { name: 'email', type: 'string', required: true, description: 'Valid billing email address for receipts.' },
      { name: 'preferred_currency', type: 'string', required: false, description: 'Default ISO currency code.' },
    ],
    examples: {
      typescript: `const customer = await virel.customers.create({
  name: 'Clara Lindqvist',
  email: 'clara@nordicgrid.example',
  preferred_currency: 'EUR',
  metadata: { region: 'Western Europe' },
});`,
      javascript: `const customer = await virel.customers.create({
  name: 'Clara Lindqvist',
  email: 'clara@nordicgrid.example',
});`,
      python: `customer = client.customers.create(
    name="Clara Lindqvist",
    email="clara@nordicgrid.example",
    preferred_currency="EUR",
)`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/customers \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -d '{"name": "Clara Lindqvist", "email": "clara@nordicgrid.example"}'`,
    },
    sampleResponse: `{
  "id": "cus_demo_8821",
  "object": "customer",
  "name": "Clara Lindqvist",
  "email": "clara@nordicgrid.example",
  "preferred_currency": "EUR",
  "created": "2026-11-28T08:30:00Z"
}`,
  },
  {
    id: 'payment-intents',
    title: 'Payment Intents',
    group: 'Core Resources',
    summary:
      'Drive the complete payment lifecycle from intent creation through 3DS verification and capture.',
    bodyParagraphs: [
      'A PaymentIntent represents your intent to collect a specific amount from a customer. It tracks every intermediate state—including requires_payment_method, requires_action, processing, succeeded, and failed—so duplicate charges never occur on page refreshes.',
    ],
    endpointBadge: { method: 'POST', path: '/v1/payment_intents' },
    parameters: [
      { name: 'amount', type: 'integer', required: true, description: 'Positive integer in minor units.' },
      { name: 'currency', type: 'string', required: true, description: 'Target collection currency.' },
      { name: 'capture_method', type: 'enum', required: false, description: 'automatic (default) or manual.' },
    ],
    examples: {
      typescript: `const confirmed = await virel.paymentIntents.confirm('pi_demo_88241', {
  payment_method: 'pm_demo_card_visa',
  return_url: 'https://app.example-merchant.invalid/checkout/complete',
});`,
      javascript: `const confirmed = await virel.paymentIntents.confirm('pi_demo_88241', {
  payment_method: 'pm_demo_card_visa',
});`,
      python: `confirmed = client.payment_intents.confirm(
    "pi_demo_88241",
    payment_method="pm_demo_card_visa",
)`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/payment_intents/pi_demo_88241/confirm \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -d '{"payment_method": "pm_demo_card_visa"}'`,
    },
    sampleResponse: `{
  "id": "pi_demo_88241",
  "status": "succeeded",
  "amount_received": 4900,
  "currency": "USD",
  "latest_transaction": "txn_demo_1025"
}`,
  },
  {
    id: 'payment-methods',
    title: 'Payment Methods',
    group: 'Core Resources',
    summary:
      'Abstract cards, bank transfers, digital wallets, and mobile money behind a uniform object schema.',
    bodyParagraphs: [
      'Instead of building separate integrations for cards, SEPA transfers, wallets, and mobile money, PaymentMethods expose a normalized structure containing rail type, region eligibility, and tokenized presentation details.',
    ],
    endpointBadge: { method: 'GET', path: '/v1/payment_methods' },
    examples: {
      typescript: `const methods = await virel.paymentMethods.list({
  region: 'Western Europe',
  currency: 'EUR',
});`,
      javascript: `const methods = await virel.paymentMethods.list({ currency: 'EUR' });`,
      python: `methods = client.payment_methods.list(region="Western Europe", currency="EUR")`,
      curl: `curl "https://api.virel-demo.invalid/v1/payment_methods?currency=EUR" \\
  -H "Authorization: Bearer vk_demo_sample_001"`,
    },
    sampleResponse: `{
  "object": "list",
  "data": [
    { "id": "pm_card", "type": "card", "available": true },
    { "id": "pm_sepa", "type": "bank_transfer", "available": true },
    { "id": "pm_wallet", "type": "digital_wallet", "available": true }
  ]
}`,
  },
  {
    id: 'transactions',
    title: 'Transactions',
    group: 'Core Resources',
    summary:
      'Query settled charges, fees, net settlement amounts, and audit timelines.',
    bodyParagraphs: [
      'Every completed PaymentIntent produces an immutable Transaction record detailing gross amount, processing fee, net balance impact, regional corridor, and risk score.',
    ],
    endpointBadge: { method: 'GET', path: '/v1/transactions' },
    examples: {
      typescript: `const page = await virel.transactions.list({
  limit: 25,
  status: 'succeeded',
  currency: 'USD',
});`,
      javascript: `const page = await virel.transactions.list({ limit: 25 });`,
      python: `page = client.transactions.list(limit=25, status="succeeded")`,
      curl: `curl "https://api.virel-demo.invalid/v1/transactions?limit=25&status=succeeded" \\
  -H "Authorization: Bearer vk_demo_sample_001"`,
    },
    sampleResponse: `{
  "object": "list",
  "has_more": false,
  "data": [
    {
      "id": "txn_demo_1024",
      "reference": "VR-2026-1024",
      "amount": 1240000,
      "currency": "USD",
      "status": "succeeded"
    }
  ]
}`,
  },
  {
    id: 'refunds',
    title: 'Refunds',
    group: 'Core Resources',
    summary:
      'Issue full or partial refunds with idempotent guarantees and automatic ledger reversal.',
    bodyParagraphs: [
      'Refunds return captured funds to the customer payment method and record an offsetting entry against your available balance. You can issue full or partial refunds directly from the API or the Merchant Dashboard.',
    ],
    endpointBadge: { method: 'POST', path: '/v1/refunds' },
    parameters: [
      { name: 'transaction_id', type: 'string', required: true, description: 'ID of the succeeded transaction to refund.' },
      { name: 'amount', type: 'integer', required: false, description: 'Optional partial amount; defaults to full remaining balance.' },
      { name: 'reason', type: 'string', required: false, description: 'requested_by_customer, duplicate, or fraudulent.' },
    ],
    examples: {
      typescript: `const refund = await virel.refunds.create({
  transaction_id: 'txn_demo_1024',
  reason: 'requested_by_customer',
});`,
      javascript: `const refund = await virel.refunds.create({ transaction_id: 'txn_demo_1024' });`,
      python: `refund = client.refunds.create(transaction_id="txn_demo_1024")`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/refunds \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -d '{"transaction_id": "txn_demo_1024"}'`,
    },
    sampleResponse: `{
  "id": "re_demo_5512",
  "object": "refund",
  "transaction_id": "txn_demo_1024",
  "status": "succeeded",
  "simulated": true
}`,
  },
  {
    id: 'payouts',
    title: 'Payouts',
    group: 'Core Resources',
    summary:
      'Initiate and monitor settlements from cleared merchant balances to verified bank accounts.',
    bodyParagraphs: [
      'Payouts move cleared funds from your Virel balance to linked settlement accounts. Every payout transitions cleanly through scheduled, in_transit, and completed states.',
    ],
    endpointBadge: { method: 'POST', path: '/v1/payouts' },
    examples: {
      typescript: `const payout = await virel.payouts.create({
  amount: 500000,
  currency: 'USD',
  destination: 'ba_demo_4419',
});`,
      javascript: `const payout = await virel.payouts.create({ amount: 500000, currency: 'USD' });`,
      python: `payout = client.payouts.create(amount=500000, currency="USD", destination="ba_demo_4419")`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/payouts \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -d '{"amount": 500000, "currency": "USD"}'`,
    },
    sampleResponse: `{
  "id": "po_demo_402",
  "object": "payout",
  "amount": 500000,
  "currency": "USD",
  "status": "in_transit",
  "simulated": true
}`,
  },
  {
    id: 'subscriptions',
    title: 'Subscriptions',
    group: 'Core Resources',
    summary:
      'Manage recurring customer contracts, billing intervals, and graceful end-of-cycle cancellations.',
    bodyParagraphs: [
      'Subscriptions link a Customer to one or more recurring price items, automatically scheduling upcoming invoices and tracking active, trialing, past_due, and canceled states.',
    ],
    endpointBadge: { method: 'POST', path: '/v1/subscriptions' },
    examples: {
      typescript: `const subscription = await virel.subscriptions.create({
  customer: 'cus_demo_8821',
  price_id: 'price_growth_monthly',
  quantity: 10,
});`,
      javascript: `const subscription = await virel.subscriptions.create({ customer: 'cus_demo_8821', price_id: 'price_growth_monthly' });`,
      python: `subscription = client.subscriptions.create(customer="cus_demo_8821", price_id="price_growth_monthly")`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/subscriptions \\
  -H "Authorization: Bearer vk_demo_sample_001" \\
  -d '{"customer": "cus_demo_8821", "price_id": "price_growth_monthly"}'`,
    },
    sampleResponse: `{
  "id": "sub_demo_705",
  "status": "active",
  "current_period_end": "2026-12-28T00:00:00Z",
  "simulated": true
}`,
  },
  {
    id: 'webhooks',
    title: 'Webhooks',
    group: 'Operations & Safety',
    summary:
      'Receive asynchronous event notifications and verify HMAC-SHA256 webhook signatures.',
    bodyParagraphs: [
      'Payment authorization, bank transfer settlement, and dispute updates occur asynchronously. Configure webhook endpoints and always verify the Virel-Signature header against the raw request body using constant-time comparison before mutating internal state.',
    ],
    examples: {
      typescript: `// Verify signature before parsing JSON body
const event = virel.webhooks.constructEvent(
  rawRequestBody,
  req.headers['virel-signature'],
  process.env.VIREL_WEBHOOK_SECRET!
);

if (event.type === 'payment_intent.succeeded') {
  await fulfillOrder(event.data.object.id);
}`,
      javascript: `const event = virel.webhooks.constructEvent(rawBody, sig, webhookSecret);`,
      python: `event = virel.Webhook.construct_event(
    payload=raw_body,
    sig_header=request.headers["Virel-Signature"],
    secret=os.environ["VIREL_WEBHOOK_SECRET"],
)`,
      curl: `# Sample webhook payload structure
{
  "id": "evt_demo_3091",
  "type": "payment_intent.succeeded",
  "created": 1795854300,
  "data": { "object": { "id": "pi_demo_88241", "status": "succeeded" } }
}`,
    },
    sampleResponse: `{
  "verified": true,
  "tolerance_seconds": 300,
  "algorithm": "HMAC-SHA256"
}`,
  },
  {
    id: 'errors',
    title: 'Errors',
    group: 'Operations & Safety',
    summary:
      'Consistent HTTP status codes and machine-readable error objects for resilient handling.',
    bodyParagraphs: [
      'Virel distinguishes client validation errors (4xx), authorization/decline responses (402), rate limits (429), and transient platform errors (5xx). Every error response provides a stable code, human-readable message, and optional param pointer.',
    ],
    examples: {
      typescript: `try {
  await virel.paymentIntents.confirm(intentId);
} catch (err) {
  if (err.type === 'card_error') {
    console.warn('Decline code:', err.code);
  }
}`,
      javascript: `// Handle structured decline codes cleanly`,
      python: `except virel.error.CardError as e:
    print(f"Payment declined: {e.code}")`,
      curl: `# Simulated 402 error payload`,
    },
    sampleResponse: `{
  "error": {
    "type": "card_error",
    "code": "insufficient_funds",
    "message": "Simulated test decline: insufficient_funds.",
    "param": "payment_method"
  }
}`,
  },
  {
    id: 'idempotency',
    title: 'Idempotency',
    group: 'Operations & Safety',
    summary:
      'Safely retry POST requests using deterministic Idempotency-Key headers.',
    bodyParagraphs: [
      'Network timeouts can leave your server unsure whether a payment or payout request succeeded. Supply a unique UUID in the Idempotency-Key header so Virel returns the original cached response rather than executing the operation twice.',
    ],
    examples: {
      typescript: `await virel.payouts.create(
  { amount: 150000, currency: 'USD', destination: 'ba_demo_4419' },
  { idempotencyKey: 'order-payout-8821-retry-safe' }
);`,
      javascript: `await virel.payouts.create(payload, { idempotencyKey: requestUuid });`,
      python: `client.payouts.create(..., idempotency_key=request_uuid)`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/payouts \\
  -H "Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" \\
  -d '{"amount": 150000, "currency": "USD"}'`,
    },
    sampleResponse: `{
  "idempotent_replayed": true,
  "original_request_id": "req_demo_7710"
}`,
  },
  {
    id: 'security',
    title: 'Security',
    group: 'Operations & Safety',
    summary:
      'Implemented security controls in this demonstration and foundational financial engineering principles.',
    bodyParagraphs: [
      'Virel is designed around least-privilege credentials, TLS encryption in transit, signed webhooks, input schema validation, and strict separation between sensitive credential inputs and merchant application code.',
      'Important transparency note: this web application is a frontend demonstration environment. It does not hold banking licenses, PCI DSS certification, or live regulatory approvals, and must not receive real payment card numbers.',
    ],
    examples: {
      typescript: `// Zod input validation pattern enforced before API calls
import { z } from 'zod';

const PaymentSchema = z.object({
  amount: z.number().int().positive().max(10_000_000),
  currency: z.enum(['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES']),
});`,
      javascript: `// Validate all external webhook payloads & form inputs`,
      python: `# Enforce TLS 1.2+ and HMAC verification on all inbound callbacks`,
      curl: `# TLS 1.3 cipher verification note (illustrative)`,
    },
    sampleResponse: `{
  "tls_in_transit": "required",
  "secret_keys_in_browser": "prohibited",
  "demo_notice": "Frontend simulation only — no live card storage"
}`,
  },
  {
    id: 'testing',
    title: 'Testing',
    group: 'Operations & Safety',
    summary:
      'Deterministic synthetic scenarios for testing approvals, declines, 3DS challenges, and errors.',
    bodyParagraphs: [
      'Use predefined scenario presets in the Interactive Payment Demo or the API Playground to verify how your checkout handles approved charges, issuer declines, additional authentication (3DS) steps, and network errors.',
    ],
    examples: {
      typescript: `// Deterministic demo test scenarios
const TEST_SCENARIOS = {
  APPROVE: 'sim_scenario_approve',
  DECLINE: 'sim_scenario_decline',
  REQUIRE_3DS: 'sim_scenario_3ds_challenge',
  NETWORK_ERROR: 'sim_scenario_error',
} as const;`,
      javascript: `// Pass test scenario token in Payment Demo`,
      python: `# Trigger deterministic sandbox states without real card numbers`,
      curl: `curl -X POST https://api.virel-demo.invalid/v1/payment_intents/confirm \\
  -d '{"scenario": "sim_scenario_3ds_challenge"}'`,
    },
    sampleResponse: `{
  "id": "pi_demo_test_3ds",
  "status": "requires_action",
  "next_action": { "type": "redirect_to_challenge_modal" }
}`,
  },
  {
    id: 'api-reference',
    title: 'API Reference',
    group: 'Operations & Safety',
    summary:
      'Complete endpoint directory and quick jump to the Interactive API Explorer.',
    bodyParagraphs: [
      'Explore all core simulated endpoints across PaymentIntents, Customers, Transactions, Refunds, Payouts, and FX Quotes. Launch the interactive API Explorer to customize parameters, execute simulated requests, and inspect headers, status codes, and latency.',
    ],
    examples: {
      typescript: `// All core resources available in @virel/sdk
// - virel.paymentIntents
// - virel.customers
// - virel.transactions
// - virel.refunds
// - virel.payouts
// - virel.subscriptions
// - virel.fx`,
      javascript: `// Inspect any endpoint live in the API Playground`,
      python: `# Full OpenAPI specification export planned for production release`,
      curl: `# Base URL (simulated): https://api.virel-demo.invalid/v1`,
    },
    sampleResponse: `{
  "endpoints": 7,
  "base_url": "https://api.virel-demo.invalid/v1",
  "mode": "local_simulation"
}`,
  },
];

export const API_EXPLORER_ENDPOINTS: ApiEndpointSpec[] = [
  {
    id: 'create-payment-intent',
    name: 'Create PaymentIntent',
    method: 'POST',
    path: '/v1/payment_intents',
    description: 'Initialize a simulated payment collection intent in any supported currency.',
    defaultParams: { idempotencyKey: 'idem_demo_88201' },
    defaultBody: {
      amount: 14900,
      currency: 'USD',
      payment_method_types: ['card', 'bank_transfer'],
      customer: 'cus_02',
      description: 'Pro Infrastructure Tier',
    },
  },
  {
    id: 'list-transactions',
    name: 'List Transactions',
    method: 'GET',
    path: '/v1/transactions',
    description: 'Retrieve recent simulated transactions filtered by status or currency.',
    defaultParams: { limit: 5, status: 'succeeded', currency: 'USD' },
  },
  {
    id: 'create-customer',
    name: 'Create Customer',
    method: 'POST',
    path: '/v1/customers',
    description: 'Register a synthetic customer profile in the local demonstration ledger.',
    defaultParams: {},
    defaultBody: {
      name: 'Sora Watanabe',
      email: 'sora@aether-ops.example',
      preferred_currency: 'JPY',
      region: 'East Asia',
    },
  },
  {
    id: 'create-refund',
    name: 'Issue Refund',
    method: 'POST',
    path: '/v1/refunds',
    description: 'Simulate a full or partial refund against an existing transaction reference.',
    defaultParams: { idempotencyKey: 'idem_refund_409' },
    defaultBody: {
      transaction_id: 'txn_demo_1024',
      amount: 12400,
      reason: 'requested_by_customer',
    },
  },
  {
    id: 'create-payout',
    name: 'Create Payout',
    method: 'POST',
    path: '/v1/payouts',
    description: 'Simulate a treasury disbursement to a linked destination bank account.',
    defaultParams: { idempotencyKey: 'idem_payout_311' },
    defaultBody: {
      amount: 5400,
      currency: 'USD',
      destination: 'ba_demo_4419',
    },
  },
  {
    id: 'fx-quote',
    name: 'Sample FX Quote',
    method: 'POST',
    path: '/v1/fx/quotes',
    description: 'Calculate an illustrative multi-currency conversion preview using sample demo rates.',
    defaultParams: {},
    defaultBody: {
      source_currency: 'EUR',
      target_currency: 'USD',
      source_amount: 10000,
    },
  },
];
