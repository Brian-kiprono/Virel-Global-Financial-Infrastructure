import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { z } from 'zod';
import { CheckoutSimState, CurrencyCode, PaymentMethodType, TransactionRecord } from '../types';
import {
  buildSimulatedTransaction,
  DEMO_CHECKOUT_PRODUCTS,
  TEST_SCENARIO_PRESETS,
  TestScenarioOutcome,
} from '../services/paymentSimulator';
import { convertUsdToDisplay, formatDateTime, formatMoney } from '../utils/format';
import { usePlatform } from '../context/PlatformContext';
import { Button } from '../components/ui/Button';

const customerSchema = z.object({
  fullName: z.string().min(2, 'Please enter a recipient name'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Please enter a company or team name'),
  billingCountry: z.string().min(2, 'Please select a billing region'),
});

const METHOD_OPTIONS: {
  id: PaymentMethodType;
  label: string;
  syntheticToken: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'card', label: 'Synthetic Test Card ···· 4242', syntheticToken: 'pm_demo_card_4242', Icon: CreditCard },
  { id: 'bank_transfer', label: 'Simulated Bank Transfer (ACH/SEPA)', syntheticToken: 'pm_demo_bank_0091', Icon: Landmark },
  { id: 'digital_wallet', label: 'Biometric Wallet (Demo)', syntheticToken: 'pm_demo_wallet_771', Icon: Wallet },
  { id: 'mobile_money', label: 'Mobile Money Push (Demo)', syntheticToken: 'pm_demo_momo_254', Icon: Smartphone },
];

export const PaymentDemo: React.FC = () => {
  const navigate = useNavigate();
  const { addSimulatedTransaction } = usePlatform();

  const [selectedProductId, setSelectedProductId] = useState(DEMO_CHECKOUT_PRODUCTS[0].id);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [fullName, setFullName] = useState('Jordan Mercer');
  const [email, setEmail] = useState('jordan.mercer@demo-buyer.example');
  const [company, setCompany] = useState('Northstar Logistics (Demo)');
  const [billingCountry, setBillingCountry] = useState('North America');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('card');
  const [scenario, setScenario] = useState<TestScenarioOutcome>('approve');
  const [simState, setSimState] = useState<CheckoutSimState>('initial');
  const [receiptTxn, setReceiptTxn] = useState<TransactionRecord | null>(null);
  const [stateNotice, setStateNotice] = useState<string>('');

  const product =
    DEMO_CHECKOUT_PRODUCTS.find((p) => p.id === selectedProductId) ?? DEMO_CHECKOUT_PRODUCTS[0];
  const convertedPrice = Number(convertUsdToDisplay(product.basePriceUsd, currency).toFixed(currency === 'JPY' ? 0 : 2));
  const methodSpec = METHOD_OPTIONS.find((m) => m.id === paymentMethod) ?? METHOD_OPTIONS[0];

  const validateCustomerStep = (): boolean => {
    const parsed = customerSchema.safeParse({
      fullName,
      email,
      company,
      billingCountry,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((iss) => {
        const key = String(iss.path[0] ?? 'form');
        errs[key] = iss.message;
      });
      setFormErrors(errs);
      return false;
    }
    setFormErrors({});
    return true;
  };

  const handleConfirmCustomer = () => {
    if (!validateCustomerStep()) return;
    setSimState('customer_entered');
    setStateNotice('Customer details validated locally.');
  };

  const handleSelectMethod = (method: PaymentMethodType) => {
    setPaymentMethod(method);
    if (simState === 'initial' || simState === 'customer_entered') {
      setSimState('method_selected');
    }
  };

  const handleRunPayment = () => {
    if (!validateCustomerStep()) return;
    setSimState('processing');
    setStateNotice('Submitting tokenized synthetic payload to local simulator...');

    window.setTimeout(() => {
      if (scenario === 'approve') {
        const txn = buildSimulatedTransaction({
          productName: product.name,
          amount: convertedPrice,
          currency,
          customerName: fullName,
          customerEmail: email,
          region: billingCountry,
          paymentMethod,
          methodLabel: methodSpec.label,
          status: 'succeeded',
        });
        addSimulatedTransaction(txn);
        setReceiptTxn(txn);
        setSimState('succeeded');
        setStateNotice('Simulated payment authorized and synced to Merchant Dashboard.');
      } else if (scenario === 'requires_action') {
        setSimState('requires_action');
        setStateNotice('Issuer simulator requested additional 3DS step-up verification.');
      } else if (scenario === 'decline') {
        const txn = buildSimulatedTransaction({
          productName: product.name,
          amount: convertedPrice,
          currency,
          customerName: fullName,
          customerEmail: email,
          region: billingCountry,
          paymentMethod,
          methodLabel: methodSpec.label,
          status: 'failed',
        });
        addSimulatedTransaction(txn);
        setReceiptTxn(txn);
        setSimState('declined');
        setStateNotice('Simulated issuer returned insufficient_funds decline.');
      } else {
        setSimState('error');
        setStateNotice('Simulated upstream gateway timeout (HTTP 504). Safe to retry with Idempotency-Key.');
      }
    }, 950);
  };

  const handleComplete3DS = (approved: boolean) => {
    setSimState('processing');
    window.setTimeout(() => {
      const txn = buildSimulatedTransaction({
        productName: product.name,
        amount: convertedPrice,
        currency,
        customerName: fullName,
        customerEmail: email,
        region: billingCountry,
        paymentMethod,
        methodLabel: methodSpec.label,
        status: approved ? 'succeeded' : 'failed',
      });
      addSimulatedTransaction(txn);
      setReceiptTxn(txn);
      setSimState(approved ? 'succeeded' : 'declined');
      setStateNotice(
        approved
          ? '3DS verification approved in simulation and synced to Merchant Dashboard.'
          : '3DS challenge failed by tester.',
      );
    }, 650);
  };

  const handleRestart = () => {
    setSimState('initial');
    setReceiptTxn(null);
    setStateNotice('');
    setFormErrors({});
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Top Banner */}
      <section className="bg-white border-b border-[#E2E6EE] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#4F46E5]">
              <Lock className="w-3.5 h-3.5" />
              <span>Synthetic Checkout Simulator · No Real Card Data Collected</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] mt-1.5">
              Interactive Payment Checkout Demo
            </h1>
            <p className="text-sm text-[#475569] mt-1.5 max-w-2xl">
              Step through every checkout state—customer validation, payment rail selection, 3DS challenges, declines, and receipts. Successful runs update the Merchant Dashboard live.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-center">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#F3F5F8] border border-[#E2E6EE] text-[#0F172A]">
              State: <strong>{simState}</strong>
            </span>
            <Button variant="outline" size="sm" onClick={handleRestart}>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Demo</span>
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* State Progress Pills */}
        <div className="mb-8 rounded-xl border border-[#E2E6EE] bg-white p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {[
              { id: 'initial', label: '1. Checkout' },
              { id: 'customer_entered', label: '2. Customer' },
              { id: 'method_selected', label: '3. Method' },
              { id: 'processing', label: '4. Processing' },
              { id: 'outcome', label: '5. Outcome / Action' },
            ].map((step) => {
              const active =
                simState === step.id ||
                (step.id === 'outcome' &&
                  ['succeeded', 'declined', 'requires_action', 'error'].includes(simState));
              return (
                <span
                  key={step.id}
                  className={`px-2.5 py-1 rounded-md font-medium ${
                    active ? 'bg-[#4F46E5] text-white' : 'bg-[#F3F5F8] text-[#64748B]'
                  }`}
                >
                  {step.label}
                </span>
              );
            })}
          </div>
          {stateNotice && <p className="text-xs text-[#475569]">{stateNotice}</p>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Product & Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">Order Summary</h2>
                <select
                  aria-label="Checkout currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-[#FAF9F6] text-xs font-mono font-semibold cursor-pointer"
                >
                  {(['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES'] as CurrencyCode[]).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5">
                {DEMO_CHECKOUT_PRODUCTS.map((item) => {
                  const selected = item.id === selectedProductId;
                  const price = convertUsdToDisplay(item.basePriceUsd, currency);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProductId(item.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#4F46E5] bg-[#EEF2FF]/60'
                          : 'border-[#E2E6EE] bg-[#FAF9F6] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0F172A]">{item.name}</p>
                          <p className="text-[11px] text-[#64748B] mt-0.5">{item.subtitle}</p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums shrink-0">
                          {formatMoney(price, currency)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <dl className="pt-4 border-t border-[#E2E6EE] space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Subtotal</dt>
                  <dd className="font-mono tabular-nums text-[#0F172A]">
                    {formatMoney(convertedPrice, currency)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Simulated Tax (0% demo)</dt>
                  <dd className="font-mono tabular-nums text-[#0F172A]">
                    {formatMoney(0, currency)}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E2E6EE] text-sm font-semibold">
                  <dt className="text-[#0F172A]">Total Due (Demo)</dt>
                  <dd className="font-mono tabular-nums text-[#0F172A]">
                    {formatMoney(convertedPrice, currency)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Test Scenario Selector */}
            <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-3">
              <p className="text-xs font-semibold text-[#0F172A]">
                Test Outcome Preset (Safe Synthetic Simulation)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TEST_SCENARIO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setScenario(preset.id)}
                    className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                      scenario === preset.id
                        ? 'border-[#4F46E5] bg-[#EEF2FF]/70'
                        : 'border-[#E2E6EE] bg-[#FAF9F6] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#0F172A]">{preset.label}</p>
                    <p className="text-[11px] font-mono text-[#64748B] mt-0.5 truncate">
                      {preset.testToken}
                    </p>
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {TEST_SCENARIO_PRESETS.find((p) => p.id === scenario)?.description}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Checkout Form or Outcome */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8 shadow-xs">
            {simState === 'processing' && (
              <div className="py-16 flex flex-col items-center text-center">
                <Loader2 className="w-10 h-10 text-[#4F46E5] animate-spin mb-4" />
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  Authorizing simulated payment...
                </h3>
                <p className="text-xs text-[#64748B] mt-1.5">
                  Evaluating synthetic token {methodSpec.syntheticToken} in {currency}
                </p>
              </div>
            )}

            {simState === 'requires_action' && (
              <div className="py-8 space-y-6">
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-amber-950">
                      3D Secure Step-Up Authentication (Simulated)
                    </h3>
                    <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                      The simulated issuing bank requested strong customer authentication for {formatMoney(convertedPrice, currency)}. Choose an authentication outcome below.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => handleComplete3DS(true)}>
                    Approve 3DS Challenge (Demo)
                  </Button>
                  <Button variant="outline" onClick={() => handleComplete3DS(false)}>
                    Simulate Challenge Failure
                  </Button>
                </div>
              </div>
            )}

            {simState === 'succeeded' && receiptTxn && (
              <div className="space-y-6">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-emerald-950">
                      Simulated Payment Succeeded
                    </h3>
                    <p className="text-xs text-emerald-900 mt-1">
                      Receipt generated and transaction added to your local Merchant Dashboard.
                    </p>
                  </div>
                </div>

                {/* Transaction Receipt */}
                <div className="rounded-xl border border-[#E2E6EE] bg-[#FAF9F6] p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E2E6EE] pb-3">
                    <div>
                      <p className="text-xs text-[#64748B]">Synthetic Receipt Reference</p>
                      <p className="font-mono text-sm font-bold text-[#0F172A]">
                        {receiptTxn.reference}
                      </p>
                    </div>
                    <span className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                      {formatMoney(receiptTxn.amount, receiptTxn.currency)}
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="text-[#64748B]">Customer</dt>
                      <dd className="font-medium text-[#0F172A] mt-0.5">{receiptTxn.customerName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#64748B]">Method</dt>
                      <dd className="font-medium text-[#0F172A] mt-0.5">{receiptTxn.methodLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-[#64748B]">Timestamp</dt>
                      <dd className="font-mono text-[#0F172A] mt-0.5">{formatDateTime(receiptTxn.createdAt)}</dd>
                    </div>
                    <div>
                      <dt className="text-[#64748B]">Product</dt>
                      <dd className="font-medium text-[#0F172A] mt-0.5">{product.name}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => navigate('/dashboard/transactions')}>
                    View in Merchant Dashboard
                  </Button>
                  <Button variant="outline" onClick={handleRestart}>
                    Run Another Payment Demo
                  </Button>
                </div>
              </div>
            )}

            {(simState === 'declined' || simState === 'error') && (
              <div className="space-y-6 py-4">
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-5 flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-rose-950">
                      {simState === 'declined'
                        ? 'Simulated Payment Declined (insufficient_funds)'
                        : 'Simulated Gateway Timeout (HTTP 504)'}
                    </h3>
                    <p className="text-xs text-rose-900 mt-1 leading-relaxed">
                      {simState === 'declined'
                        ? 'The synthetic issuer declined this test preset. Switch to Instant Approval or retry with another method.'
                        : 'The simulated upstream processor timed out. Because an Idempotency-Key protects this session, retrying will not duplicate charges.'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => {
                      setScenario('approve');
                      setSimState('method_selected');
                    }}
                  >
                    Switch to Approval Preset & Retry
                  </Button>
                  <Button variant="outline" onClick={handleRestart}>
                    Restart Demo
                  </Button>
                </div>
              </div>
            )}

            {['initial', 'customer_entered', 'method_selected'].includes(simState) && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    Customer & Billing Details
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Safe synthetic inputs only — no sensitive financial data is persisted externally.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-medium text-[#334155] mb-1">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                    {formErrors.fullName && (
                      <p className="text-xs text-rose-600 mt-1">{formErrors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-medium text-[#334155] mb-1">
                      Billing Email
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-rose-600 mt-1">{formErrors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-company" className="block text-xs font-medium text-[#334155] mb-1">
                      Company Name
                    </label>
                    <input
                      id="chk-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-region" className="block text-xs font-medium text-[#334155] mb-1">
                      Billing Region
                    </label>
                    <select
                      id="chk-region"
                      value={billingCountry}
                      onChange={(e) => setBillingCountry(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm bg-white"
                    >
                      <option value="North America">North America</option>
                      <option value="Western Europe">Western Europe</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="East Africa">East Africa</option>
                      <option value="Southeast Asia">Southeast Asia</option>
                      <option value="East Asia">East Asia</option>
                    </select>
                  </div>
                </div>

                {simState === 'initial' && (
                  <Button variant="outline" size="sm" onClick={handleConfirmCustomer}>
                    Validate & Lock Customer Step
                  </Button>
                )}

                <div className="pt-5 border-t border-[#E2E6EE] space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-semibold text-[#0F172A]">
                      Select Synthetic Payment Method
                    </h3>
                    <span className="text-[11px] font-mono text-[#64748B]">Predefined Test Tokens</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {METHOD_OPTIONS.map((m) => {
                      const Icon = m.Icon;
                      const active = m.id === paymentMethod;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleSelectMethod(m.id)}
                          className={`text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                            active
                              ? 'border-[#4F46E5] bg-[#EEF2FF]/70'
                              : 'border-[#E2E6EE] bg-[#FAF9F6] hover:border-[#CBD5E1]'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#0F172A] truncate">{m.label}</p>
                            <p className="text-[11px] font-mono text-[#64748B] mt-0.5">
                              {m.syntheticToken}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4">
                  <Button size="lg" className="w-full" onClick={handleRunPayment}>
                    Pay {formatMoney(convertedPrice, currency)} (Simulated)
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
