import { CurrencyCode } from '../types';

/**
 * Clearly labeled illustrative demonstration exchange rates relative to 1 USD.
 * Not live market quotes.
 */
export const SAMPLE_FX_RATES_FROM_USD: Record<CurrencyCode, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  SGD: 1.34,
  JPY: 151.4,
  KES: 129.2,
};

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; name: string; decimals: number }
> = {
  USD: { symbol: '$', name: 'US Dollar', decimals: 2 },
  EUR: { symbol: '€', name: 'Euro', decimals: 2 },
  GBP: { symbol: '£', name: 'British Pound', decimals: 2 },
  SGD: { symbol: 'S$', name: 'Singapore Dollar', decimals: 2 },
  JPY: { symbol: '¥', name: 'Japanese Yen', decimals: 0 },
  KES: { symbol: 'KSh ', name: 'Kenyan Shilling', decimals: 2 },
};

export function formatMoney(
  amount: number,
  currency: CurrencyCode = 'USD',
  compact = false,
): string {
  const meta = CURRENCY_META[currency] || CURRENCY_META.USD;
  if (compact && Math.abs(amount) >= 1_000_000) {
    return `${meta.symbol}${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (compact && Math.abs(amount) >= 10_000) {
    return `${meta.symbol}${(amount / 1_000).toFixed(1)}k`;
  }
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: meta.decimals,
      maximumFractionDigits: meta.decimals,
    }).format(amount);
  } catch {
    return `${meta.symbol}${amount.toFixed(meta.decimals)}`;
  }
}

export function convertUsdToDisplay(amountUsd: number, targetCurrency: CurrencyCode): number {
  const rate = SAMPLE_FX_RATES_FROM_USD[targetCurrency] ?? 1;
  return amountUsd * rate;
}

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
): { converted: number; rate: number } {
  const fromRate = SAMPLE_FX_RATES_FROM_USD[from] ?? 1;
  const toRate = SAMPLE_FX_RATES_FROM_USD[to] ?? 1;
  const rate = toRate / fromRate;
  return {
    converted: amount * rate,
    rate,
  };
}

export function formatDateShort(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
