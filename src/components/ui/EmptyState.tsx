import React from 'react';
import { Inbox } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 border border-dashed border-[#CBD5E1] rounded-xl bg-[#FAF9F6]">
      <div className="w-11 h-11 rounded-xl bg-white border border-[#E2E6EE] flex items-center justify-center text-[#475569] mb-4">
        <Inbox className="w-5 h-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[#0F172A]">{title}</h3>
      <p className="text-sm text-[#64748B] max-w-sm mt-1.5">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
