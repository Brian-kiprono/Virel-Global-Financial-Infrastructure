import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

export type SemanticTone =
  | 'succeeded'
  | 'completed'
  | 'active'
  | 'won'
  | 'pending'
  | 'in_transit'
  | 'scheduled'
  | 'requires_action'
  | 'needs_response'
  | 'under_review'
  | 'trialing'
  | 'past_due'
  | 'failed'
  | 'lost'
  | 'canceled'
  | 'refunded'
  | 'inactive'
  | 'review';

const CONFIG: Record<
  SemanticTone,
  { label: string; text: string; bg: string; border: string; Icon: React.FC<{ className?: string }> }
> = {
  succeeded: {
    label: 'Succeeded',
    text: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    Icon: CheckCircle2,
  },
  completed: {
    label: 'Completed',
    text: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    Icon: CheckCircle2,
  },
  active: {
    label: 'Active',
    text: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    Icon: CheckCircle2,
  },
  won: {
    label: 'Won',
    text: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    Icon: CheckCircle2,
  },
  pending: {
    label: 'Pending',
    text: 'text-amber-800',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    Icon: Clock,
  },
  in_transit: {
    label: 'In Transit',
    text: 'text-indigo-800',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    Icon: Clock,
  },
  scheduled: {
    label: 'Scheduled',
    text: 'text-slate-700',
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    Icon: Clock,
  },
  requires_action: {
    label: 'Action Required',
    text: 'text-amber-800',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    Icon: AlertTriangle,
  },
  needs_response: {
    label: 'Needs Response',
    text: 'text-amber-800',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    Icon: ShieldAlert,
  },
  under_review: {
    label: 'Under Review',
    text: 'text-indigo-800',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    Icon: Clock,
  },
  trialing: {
    label: 'Trialing',
    text: 'text-indigo-800',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    Icon: Clock,
  },
  past_due: {
    label: 'Past Due',
    text: 'text-amber-800',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    Icon: AlertTriangle,
  },
  review: {
    label: 'In Review',
    text: 'text-amber-800',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    Icon: AlertTriangle,
  },
  failed: {
    label: 'Failed',
    text: 'text-rose-800',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    Icon: XCircle,
  },
  lost: {
    label: 'Lost',
    text: 'text-rose-800',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    Icon: XCircle,
  },
  canceled: {
    label: 'Canceled',
    text: 'text-slate-700',
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    Icon: XCircle,
  },
  inactive: {
    label: 'Inactive',
    text: 'text-slate-700',
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    Icon: XCircle,
  },
  refunded: {
    label: 'Refunded',
    text: 'text-slate-800',
    bg: 'bg-slate-100',
    border: 'border-slate-300',
    Icon: RotateCcw,
  },
};

export const StatusBadge: React.FC<{ status: SemanticTone; customLabel?: string }> = ({
  status,
  customLabel,
}) => {
  const item = CONFIG[status] ?? CONFIG.pending;
  const Icon = item.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border whitespace-nowrap ${item.bg} ${item.text} ${item.border}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{customLabel ?? item.label}</span>
    </span>
  );
};
