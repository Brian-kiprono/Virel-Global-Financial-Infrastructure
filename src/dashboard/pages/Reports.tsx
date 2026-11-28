import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { exportToCsv } from '../../services/csvExport';
import { formatDateShort, formatMoney } from '../../utils/format';
import { Button } from '../../components/ui/Button';

type ReportKind = 'revenue' | 'transactions' | 'payouts' | 'refunds';

export const Reports: React.FC = () => {
  const { transactions, payouts, preferences } = usePlatform();
  const [kind, setKind] = useState<ReportKind>('revenue');
  const [exportedNote, setExportedNote] = useState('');

  const refundedTxns = transactions.filter((t) => t.status === 'refunded');
  const succeededTxns = transactions.filter((t) => t.status === 'succeeded');

  const handleExport = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    if (kind === 'transactions') {
      exportToCsv(
        `virel-demo-transactions-${stamp}.csv`,
        ['Reference', 'Customer', 'Method', 'Status', 'Currency', 'Amount', 'Fee', 'Net', 'Date'],
        transactions.map((t) => [
          t.reference,
          t.customerName,
          t.methodLabel,
          t.status,
          t.currency,
          t.amount,
          t.feeAmount,
          t.netAmount,
          t.createdAt,
        ]),
      );
    } else if (kind === 'revenue') {
      exportToCsv(
        `virel-demo-revenue-${stamp}.csv`,
        ['Reference', 'Customer', 'Region', 'Currency', 'Gross', 'Fee', 'Net', 'USD_Equivalent'],
        succeededTxns.map((t) => [
          t.reference,
          t.customerName,
          t.region,
          t.currency,
          t.amount,
          t.feeAmount,
          t.netAmount,
          t.usdEquivalent,
        ]),
      );
    } else if (kind === 'payouts') {
      exportToCsv(
        `virel-demo-payouts-${stamp}.csv`,
        ['Reference', 'Destination', 'Status', 'Currency', 'Amount', 'InitiatedAt', 'Simulated'],
        payouts.map((p) => [
          p.reference,
          p.destinationBank,
          p.status,
          p.currency,
          p.amount,
          p.initiatedAt,
          'true',
        ]),
      );
    } else {
      exportToCsv(
        `virel-demo-refunds-${stamp}.csv`,
        ['Reference', 'Customer', 'Currency', 'RefundedAmount', 'Date'],
        refundedTxns.map((t) => [
          t.reference,
          t.customerName,
          t.currency,
          t.refundedAmount,
          t.createdAt,
        ]),
      );
    }
    setExportedNote(`Downloaded virel-demo-${kind}-${stamp}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">
            Virel LedgerSight · Exportable Synthetic Statements
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
            Financial Reports
          </h1>
        </div>
        <Button size="sm" onClick={handleExport}>
          <Download className="w-4 h-4" />
          <span>Download CSV ({kind})</span>
        </Button>
      </div>

      {exportedNote && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-900">
          {exportedNote}
        </div>
      )}

      {/* Report Type Selector */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-[#E2E6EE] rounded-xl w-fit">
        {(
          [
            { id: 'revenue', label: `Revenue (${succeededTxns.length})` },
            { id: 'transactions', label: `Transactions (${transactions.length})` },
            { id: 'payouts', label: `Payouts (${payouts.length})` },
            { id: 'refunds', label: `Refunds (${refundedTxns.length})` },
          ] as { id: ReportKind; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setKind(tab.id);
              setExportedNote('');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              kind === tab.id ? 'bg-[#0F172A] text-white' : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Preview Table */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E6EE] flex items-center justify-between text-xs">
          <span className="font-semibold text-[#0F172A] capitalize">{kind} Report Preview</span>
          <span className="font-mono text-[#64748B]">
            Period: {preferences.dateRange} · Synthetic Dataset
          </span>
        </div>

        <div className="overflow-x-auto virel-scroll">
          {kind === 'payouts' ? (
            <table className="w-full text-left border-collapse min-w-[600px] text-xs">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-[#64748B]">
                  <th className="py-3 px-6 font-medium">Reference</th>
                  <th className="py-3 px-4 font-medium">Destination</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-6 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EE]">
                {payouts.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 px-6 font-mono font-semibold">{p.reference}</td>
                    <td className="py-3 px-4">{p.destinationBank}</td>
                    <td className="py-3 px-4 capitalize">{p.status}</td>
                    <td className="py-3 px-4 font-mono">{formatDateShort(p.initiatedAt)}</td>
                    <td className="py-3 px-6 font-mono text-right tabular-nums">
                      {formatMoney(p.amount, p.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse min-w-[640px] text-xs">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-[#64748B]">
                  <th className="py-3 px-6 font-medium">Reference</th>
                  <th className="py-3 px-4 font-medium">Customer</th>
                  <th className="py-3 px-4 font-medium">Region</th>
                  <th className="py-3 px-4 font-medium text-right">Gross</th>
                  <th className="py-3 px-4 font-medium text-right">Fee</th>
                  <th className="py-3 px-6 font-medium text-right">Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EE]">
                {(kind === 'revenue'
                  ? succeededTxns
                  : kind === 'refunds'
                    ? refundedTxns
                    : transactions
                ).map((t) => (
                  <tr key={t.id}>
                    <td className="py-3 px-6 font-mono font-semibold">{t.reference}</td>
                    <td className="py-3 px-4">{t.customerName}</td>
                    <td className="py-3 px-4">{t.region}</td>
                    <td className="py-3 px-4 font-mono text-right tabular-nums">
                      {formatMoney(t.amount, t.currency)}
                    </td>
                    <td className="py-3 px-4 font-mono text-right tabular-nums">
                      {formatMoney(t.feeAmount, t.currency)}
                    </td>
                    <td className="py-3 px-6 font-mono font-semibold text-right tabular-nums">
                      {formatMoney(t.netAmount, t.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
