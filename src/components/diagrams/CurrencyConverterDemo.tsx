import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { CurrencyCode } from '../../types';
import { CURRENCY_META, convertCurrency, formatMoney } from '../../utils/format';

const CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES'];

export const CurrencyConverterDemo: React.FC = () => {
  const [amount, setAmount] = useState<string>('12500');
  const [source, setSource] = useState<CurrencyCode>('EUR');
  const [target, setTarget] = useState<CurrencyCode>('USD');
  const [spreadPercent, setSpreadPercent] = useState<number>(0.6);

  const numericAmount = Math.max(0, Number(amount) || 0);
  const { converted, rate } = convertCurrency(numericAmount, source, target);
  const conversionFee = converted * (spreadPercent / 100);
  const netTarget = Math.max(0, converted - conversionFee);

  const handleSwap = () => {
    setSource(target);
    setTarget(source);
  };

  return (
    <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 md:p-7 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E2E6EE]">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">FX Conversion Simulator</p>
          <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-0.5">
            Preview multi-currency treasury conversions
          </h3>
        </div>
        <span className="text-xs font-mono text-[#64748B]">
          Illustrative sample rates (not live FX quotes)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end mt-6">
        <div className="lg:col-span-4">
          <label htmlFor="fx-amount" className="block text-xs font-medium text-[#475569] mb-1.5">
            Source Amount
          </label>
          <div className="flex rounded-xl border border-[#CBD5E1] bg-white overflow-hidden focus-within:border-[#4F46E5]">
            <input
              id="fx-amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F172A] focus:outline-none"
            />
            <select
              aria-label="Source currency"
              value={source}
              onChange={(e) => setSource(e.target.value as CurrencyCode)}
              className="px-3 py-2.5 bg-[#F3F5F8] border-l border-[#E2E6EE] text-xs font-mono font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap currencies"
            className="w-10 h-10 rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] hover:bg-[#EEF2FF] hover:border-[#4F46E5] flex items-center justify-center text-[#334155] transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="fx-target" className="block text-xs font-medium text-[#475569] mb-1.5">
            Target Currency ({CURRENCY_META[target].name})
          </label>
          <div className="flex rounded-xl border border-[#E2E6EE] bg-[#FAF9F6] overflow-hidden">
            <div className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold tabular-nums text-[#0F172A]">
              {formatMoney(netTarget, target)}
            </div>
            <select
              id="fx-target"
              value={target}
              onChange={(e) => setTarget(e.target.value as CurrencyCode)}
              className="px-3 py-2.5 bg-[#F3F5F8] border-l border-[#E2E6EE] text-xs font-mono font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="fx-spread" className="block text-xs font-medium text-[#475569] mb-1.5">
            Demo Spread Model
          </label>
          <select
            id="fx-spread"
            value={spreadPercent}
            onChange={(e) => setSpreadPercent(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0F172A] cursor-pointer"
          >
            <option value={1.0}>Starter (1.00% demo)</option>
            <option value={0.6}>Growth (0.60% demo)</option>
            <option value={0.35}>Enterprise (0.35% demo)</option>
          </select>
        </div>
      </div>

      {/* Breakdown row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-[#E2E6EE] text-xs">
        <div>
          <span className="text-[#64748B]">Illustrative Sample Rate</span>
          <p className="font-mono font-semibold text-[#0F172A] tabular-nums mt-1">
            1 {source} = {rate.toFixed(4)} {target}
          </p>
        </div>
        <div>
          <span className="text-[#64748B]">Estimated Conversion Fee ({spreadPercent.toFixed(2)}%)</span>
          <p className="font-mono font-semibold text-[#0F172A] tabular-nums mt-1">
            {formatMoney(conversionFee, target)}
          </p>
        </div>
        <div>
          <span className="text-[#64748B]">Net Settled in {target}</span>
          <p className="font-mono font-semibold text-emerald-700 tabular-nums mt-1">
            {formatMoney(netTarget, target)}
          </p>
        </div>
      </div>
    </div>
  );
};
