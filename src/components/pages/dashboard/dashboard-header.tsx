'use client';

import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function DashboardHeader() {
  const handleCreate = () => {
    toast.info('Feature coming soon', {
      description: 'This feature is currently under development.',
    });
  };

  return (
    <div className="flex items-center gap-[16px] h-[48px]">
      <div className="flex flex-col items-start gap-[8px] flex-1 min-w-0">
        <div className="flex items-center gap-[8px]">
          <h1 className="type-title-3 text-[20px] leading-[20px] tracking-[0.01em] text-[var(--content-emphasis)]">
            Dashboard
          </h1>
        </div>
        <p className="text-[14px] leading-[20px] font-normal text-[var(--content-subtle)] truncate">
          Here&apos;s your pipeline health and sales activity at a glance.
        </p>
      </div>

      <Button
        onClick={handleCreate}
        className="shrink-0 h-[32px] w-[89px] rounded-[8px] bg-[var(--btn-primary)] hover:bg-[var(--btn-primary-hover)] text-[var(--color-gray-50)] flex items-center justify-center gap-[4px] px-[10px] py-[8px] border-0"
      >
        <Plus className="h-[16px] w-[16px]" />
        <span className="text-[14px] leading-[16px] font-medium">Create</span>
      </Button>
    </div>
  );
}
