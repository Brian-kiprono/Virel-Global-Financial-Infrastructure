import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { TransactionStatus } from '../../types';
import { formatDateTime, formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';

type PaymentTab = 'all' | 'succeeded' | 'pending' | 'failed' | 'refunded';

export const Payments: React.FC = () => {
  const { transactions, issueSimulatedRefund } = usePlatform();
  const [tab, setTab] = useState<PaymentTab>('all');
  const [refundNotice, setRefundNotice] = useState<string>('');

  const filtered = useMemo(() => {
    if (tab === 'all') return transactions;
    if (tab === 'pending') {
      return transactions.filter((t) => t.status === 'pending' || t.status === 'requires_action');
    }
    return transactions.filter((t) => t.status === tab);
  }, [transactions, tab]);

  const counts = useMemo(() => {
    const map: Record<TransactionStatus | 'all', number> = {
      all: transactions.length,
      succeeded: 0,
      pending: 0,
      requires_action: 0,
      failed: 0,
      refunded: 0,
    };
    transactions.forEach((t) => {
      map[t.status] += 1;
    });
    return map;
  }, [transactions]);

  const handleRefund = (id: string, ref: string) => {
    issueSimulatedRefund(id);
    setRefundNotice(`Simulated full refund issued for ${ref}. Dashboard balances updated.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4F46E5]">Payment Activity & Refunds (Demo)</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
          Payments
        </h1>
      </div>

      {refundNotice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-900 flex items-center justify-between gap-4">
          <span>{refundNotice}</span>
          <button
            type="button"
            onClick={() => setRefundNotice('')}
            className="text-emerald-800 underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-[#E2E6EE] rounded-xl w-fit">
        {(
          [
            { id: 'all', label: `All (${counts.all})` },
            { id: 'succeeded', label: `Succeeded (${counts.succeeded})` },
            { id: 'pending', label: `Pending (${counts.pending + counts.requires_action})` },
            { id: 'failed', label: `Failed (${counts.failed})` },
            { id: 'refunded', label: `Refunded (${counts.refunded})` },
          ] as { id: PaymentTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? 'bg-[#0F172A] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Payment Activity Cards/Rows */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white divide-y divide-[#E2E6EE]">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF9F6]"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-bold text-[#0F172A]">{t.reference}</span>
                <StatusBadge status={t.status} />
                <span className="text-xs text-[#64748B] font-mono">
                  {formatDateTime(t.createdAt)}
                </span>
              </div>
              <p className="text-xs text-[#334155]">
                <strong>{t.customerName}</strong> · {t.description} · {t.methodLabel}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="font-mono text-base font-bold text-[#0F172A] tabular-nums">
                  {formatMoney(t.amount, t.currency)}
                </p>
                <p className="text-[11px] font-mono text-[#64748B] tabular-nums">
                  Net {formatMoney(t.netAmount, t.currency)}
                </p>
              </div>
              {t.status === 'succeeded' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRefund(t.id, t.reference)}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Refund</span>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
