import React, { useState } from 'react';
import { Building2, Info, Plus } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { convertUsdToDisplay, formatDateShort, formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Overlay';
import { PayoutSettlementDiagram } from '../../components/diagrams/PayoutSettlementDiagram';

export const Payouts: React.FC = () => {
  const {
    payouts,
    preferences,
    availableBalanceUsd,
    pendingBalanceUsd,
    requestSimulatedPayout,
  } = usePlatform();

  const cur = preferences.displayCurrency;
  const availableDisplay = convertUsdToDisplay(availableBalanceUsd, cur);
  const pendingDisplay = convertUsdToDisplay(pendingBalanceUsd, cur);

  const [modalOpen, setModalOpen] = useState(false);
  const [amountInput, setAmountInput] = useState('2500');
  const [destination, setDestination] = useState('Mercury Commercial Checking (Demo)');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amountInput);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setError('Enter a positive payout amount.');
      return;
    }
    if (numeric > availableDisplay) {
      setError(`Requested payout exceeds available demo balance (${formatMoney(availableDisplay, cur)}).`);
      return;
    }
    const created = requestSimulatedPayout(numeric, destination);
    setModalOpen(false);
    setError('');
    setSuccessMsg(
      `Simulated payout ${created.reference} queued for ${formatMoney(created.amount, created.currency)}. No real funds are moved.`,
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">
            Treasury Settlements · Simulated Demonstration Only
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
            Payouts
          </h1>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Request Simulated Payout</span>
        </Button>
      </div>

      <div className="rounded-xl bg-[#EEF2FF]/70 border border-indigo-200 px-4 py-3 flex items-start gap-2.5 text-xs text-indigo-950">
        <Info className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
        <span>
          Payout balances and transfer dispatches in this workspace are simulated demonstrations. No external banking network is connected and no real funds move.
        </span>
      </div>

      {successMsg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-900">
          {successMsg}
        </div>
      )}

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E2E6EE] bg-white p-5">
          <p className="text-xs text-[#64748B]">Available for Payout ({cur})</p>
          <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums mt-1.5">
            {formatMoney(availableDisplay, cur)}
          </p>
          <p className="text-[11px] text-emerald-700 mt-1">Cleared simulated balance</p>
        </div>
        <div className="rounded-xl border border-[#E2E6EE] bg-white p-5">
          <p className="text-xs text-[#64748B]">Pending Settlement ({cur})</p>
          <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums mt-1.5">
            {formatMoney(pendingDisplay, cur)}
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">Awaiting clearing window</p>
        </div>
        <div className="rounded-xl border border-[#E2E6EE] bg-white p-5">
          <p className="text-xs text-[#64748B]">Primary Destination (Demo)</p>
          <div className="flex items-center gap-2 mt-2">
            <Building2 className="w-4 h-4 text-[#4F46E5]" />
            <span className="text-sm font-semibold text-[#0F172A]">Mercury Checking ···· 4419</span>
          </div>
          <p className="text-[11px] text-[#64748B] mt-1">Automated daily sweep enabled</p>
        </div>
      </div>

      {/* Payout History Table */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E6EE]">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">Payout History</h2>
        </div>
        <div className="overflow-x-auto virel-scroll">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs text-[#64748B]">
                <th className="py-3 px-6 font-medium">Reference</th>
                <th className="py-3 px-4 font-medium">Destination</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Initiated</th>
                <th className="py-3 px-4 font-medium">Est. Arrival</th>
                <th className="py-3 px-6 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EE] text-xs">
              {payouts.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 px-6 font-mono font-semibold text-[#0F172A]">
                    {p.reference}
                  </td>
                  <td className="py-3.5 px-4 text-[#334155]">
                    {p.destinationBank} ···· {p.destinationLast4}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#64748B] tabular-nums">
                    {formatDateShort(p.initiatedAt)}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#64748B] tabular-nums">
                    {formatDateShort(p.estimatedArrival)}
                  </td>
                  <td className="py-3.5 px-6 font-mono font-semibold text-[#0F172A] text-right tabular-nums">
                    {formatMoney(p.amount, p.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PayoutSettlementDiagram />

      {/* Simulated Payout Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Request Simulated Payout"
        subtitle="Creates a demonstration payout entry — no real funds are transferred."
      >
        <form onSubmit={handleRequestPayout} className="space-y-4">
          {error && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="po-amount" className="block text-xs font-medium text-[#334155] mb-1">
              Amount ({cur}) — Max {formatMoney(availableDisplay, cur)}
            </label>
            <input
              id="po-amount"
              type="number"
              min="1"
              step="0.01"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="po-dest" className="block text-xs font-medium text-[#334155] mb-1">
              Destination Account (Demo)
            </label>
            <select
              id="po-dest"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm bg-white"
            >
              <option value="Mercury Commercial Checking (Demo)">Mercury Commercial Checking (Demo)</option>
              <option value="Deutsche Handelsbank Treasury (Demo)">Deutsche Handelsbank Treasury (Demo)</option>
            </select>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Queue Simulated Payout</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
