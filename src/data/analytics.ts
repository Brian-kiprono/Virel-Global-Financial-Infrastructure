import { CurrencyCode, DateRangePreset, TransactionRecord } from '../types';
import { convertUsdToDisplay } from '../utils/format';

export interface TimeSeriesPoint {
  label: string;
  volume: number;
  revenue: number;
  successRate: number;
  payouts: number;
  refunds: number;
}

export function buildAnalyticsSeries(
  range: DateRangePreset,
  currency: CurrencyCode,
  transactions: TransactionRecord[],
): TimeSeriesPoint[] {
  const days = range === '7d' ? 7 : range === '30d' ? 12 : range === '90d' ? 16 : 10;
  const labels7 = ['Nov 22', 'Nov 23', 'Nov 24', 'Nov 25', 'Nov 26', 'Nov 27', 'Nov 28'];
  const baseVolumesUsd = [
    14200, 16800, 15100, 19400, 22300, 25800, 27900, 21400, 24100, 26700, 29300, 31500, 28600,
    33200, 34900, 37200,
  ];

  // Add any newly simulated checkout transactions onto the final bucket so charts stay consistent!
  const extraVolumeUsd = transactions
    .filter((t) => t.id.startsWith('txn_sim_'))
    .reduce((acc, t) => acc + (t.status === 'succeeded' ? t.usdEquivalent : 0), 0);

  const extraRefundUsd = transactions
    .reduce((acc, t) => acc + (t.status === 'refunded' ? t.usdEquivalent : 0), 0);

  return Array.from({ length: days }, (_, idx) => {
    const rawVolUsd =
      baseVolumesUsd[idx % baseVolumesUsd.length] + (idx === days - 1 ? extraVolumeUsd : 0);
    const vol = Math.round(convertUsdToDisplay(rawVolUsd, currency));
    const netRev = Math.round(vol * 0.969);
    const payout = Math.round(vol * 0.82);
    const refund = Math.round(
      convertUsdToDisplay(
        (idx === days - 1 ? extraRefundUsd * 0.25 : 480 + (idx % 3) * 210),
        currency,
      ),
    );
    const label =
      range === '7d'
        ? labels7[idx]
        : range === '30d'
          ? `Day ${idx * 2 + 2}`
          : range === '90d'
            ? `Wk ${idx + 1}`
            : `Int ${idx + 1}`;
    const successRate = Number((96.8 + ((idx * 7) % 24) / 10).toFixed(1));
    return {
      label,
      volume: vol,
      revenue: netRev,
      successRate: Math.min(99.4, successRate),
      payouts: payout,
      refunds: refund,
    };
  });
}

export function buildMethodDistribution(transactions: TransactionRecord[]) {
  const counts: Record<string, { name: string; value: number }> = {
    card: { name: 'Cards', value: 0 },
    bank_transfer: { name: 'Bank Transfers', value: 0 },
    digital_wallet: { name: 'Digital Wallets', value: 0 },
    mobile_money: { name: 'Mobile Money', value: 0 },
    local_rail: { name: 'Regional Instant', value: 0 },
  };
  for (const t of transactions) {
    if (counts[t.paymentMethod]) {
      counts[t.paymentMethod].value += Math.round(t.usdEquivalent);
    }
  }
  return Object.values(counts).filter((c) => c.value > 0);
}

export function buildRegionalDistribution(transactions: TransactionRecord[]) {
  const map: Record<string, number> = {};
  for (const t of transactions) {
    map[t.region] = (map[t.region] || 0) + Math.round(t.usdEquivalent);
  }
  return Object.entries(map)
    .map(([region, volumeUsd]) => ({ region, volumeUsd }))
    .sort((a, b) => b.volumeUsd - a.volumeUsd);
}
