import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { convertUsdToDisplay, formatDateShort, formatMoney } from '../../utils/format';
import { buildAnalyticsSeries } from '../../data/analytics';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';

export const Overview: React.FC = () => {
  const navigate = useNavigate();
  const {
    transactions,
    payouts,
    preferences,
    availableBalanceUsd,
    pendingBalanceUsd,
  } = usePlatform();

  const cur = preferences.displayCurrency;

  const metrics = useMemo(() => {
    const succeeded = transactions.filter((t) => t.status === 'succeeded');
    const failed = transactions.filter((t) => t.status === 'failed');
    const refunded = transactions.filter((t) => t.status === 'refunded');
    const grossUsd = succeeded.reduce((s, t) => s + t.usdEquivalent, 0);
    const netUsd = grossUsd * 0.969;
    const refundedUsd = refunded.reduce((s, t) => s + t.usdEquivalent, 0);
    const avgUsd = succeeded.length ? grossUsd / succeeded.length : 0;
    const pendingPayoutUsd = payouts
      .filter((p) => p.status !== 'completed')
      .reduce((s, p) => s + (p.currency === 'EUR' ? p.amount / 0.92 : p.amount), 0);

    return {
      gross: convertUsdToDisplay(grossUsd, cur),
      net: convertUsdToDisplay(netUsd, cur),
      succeededCount: succeeded.length,
      failedCount: failed.length,
      refundedAmount: convertUsdToDisplay(refundedUsd, cur),
      avgTx: convertUsdToDisplay(avgUsd, cur),
      available: convertUsdToDisplay(availableBalanceUsd, cur),
      pendingPayouts: convertUsdToDisplay(pendingPayoutUsd + pendingBalanceUsd * 0.2, cur),
    };
  }, [transactions, payouts, cur, availableBalanceUsd, pendingBalanceUsd]);

  const series = useMemo(
    () => buildAnalyticsSeries(preferences.dateRange, cur, transactions),
    [preferences.dateRange, cur, transactions],
  );

  const kpiCards = [
    { label: 'Total Processed Volume', value: formatMoney(metrics.gross, cur), delta: '+14.2% vs prior period' },
    { label: 'Net Revenue', value: formatMoney(metrics.net, cur), delta: '96.9% net margin (demo)' },
    { label: 'Successful Payments', value: String(metrics.succeededCount), delta: '98.1% approval benchmark' },
    { label: 'Failed Payments', value: String(metrics.failedCount), delta: 'Inspect retry eligibility' },
    { label: 'Refunds Issued', value: formatMoney(metrics.refundedAmount, cur), delta: '0.8% refund ratio' },
    { label: 'Average Transaction Value', value: formatMoney(metrics.avgTx, cur), delta: '+3.4% vs prior period' },
    { label: 'Available Balance', value: formatMoney(metrics.available, cur), delta: 'Ready for demo payout' },
    { label: 'Pending Payouts', value: formatMoney(metrics.pendingPayouts, cur), delta: 'Clearing in transit' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">
            Merchant Overview · Synthetic Demonstration Ledger ({preferences.dateRange})
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
            Financial Operations Summary
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={() => navigate('/payment-demo')}>
            Run Checkout Demo
          </Button>
          <Button size="sm" onClick={() => navigate('/dashboard/payouts')}>
            <span>Manage Payouts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E6EE] bg-white p-5 flex flex-col justify-between"
          >
            <p className="text-xs text-[#64748B]">{card.label}</p>
            <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums mt-2">
              {card.value}
            </p>
            <p className="text-[11px] text-[#475569] mt-1.5">{card.delta}</p>
          </div>
        ))}
      </div>

      {/* Main Volume Chart */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Processed Volume vs Net Revenue ({cur})
            </h2>
            <p className="text-xs text-[#64748B]">
              Updates automatically with date range, display currency, and simulated checkouts
            </p>
          </div>
          <Link
            to="/dashboard/analytics"
            className="text-xs font-semibold text-[#4F46E5] hover:underline"
          >
            Open 7-Chart Analytics Suite
          </Link>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="dashVolGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatMoney(v, cur, true)}
              />
              <Tooltip
                formatter={(val) => [formatMoney(Number(val ?? 0), cur), 'Amount']}
                contentStyle={{ borderRadius: '10px', borderColor: '#E2E6EE', fontSize: '12px' }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                name="Gross Volume"
                stroke="#4F46E5"
                strokeWidth={2}
                fill="url(#dashVolGrad)"
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Net Revenue"
                stroke="#059669"
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Preview */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E6EE] flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Recent Transactions
          </h2>
          <Link
            to="/dashboard/transactions"
            className="text-xs font-semibold text-[#4F46E5] hover:underline"
          >
            View all ({transactions.length})
          </Link>
        </div>
        <div className="overflow-x-auto virel-scroll">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs text-[#64748B]">
                <th className="py-3 px-6 font-medium">Reference</th>
                <th className="py-3 px-4 font-medium">Customer</th>
                <th className="py-3 px-4 font-medium">Method</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-6 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EE] text-xs">
              {transactions.slice(0, 6).map((t) => (
                <tr key={t.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 px-6 font-mono font-semibold text-[#0F172A]">{t.reference}</td>
                  <td className="py-3.5 px-4 text-[#334155]">{t.customerName}</td>
                  <td className="py-3.5 px-4 text-[#64748B]">{t.methodLabel}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#64748B] tabular-nums">
                    {formatDateShort(t.createdAt)}
                  </td>
                  <td className="py-3.5 px-6 font-mono font-semibold text-[#0F172A] text-right tabular-nums">
                    {formatMoney(t.amount, t.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
