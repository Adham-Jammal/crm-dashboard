'use client';

import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function DashboardHeader() {
  const handleCreate = () => {
    toast.info('Feature coming soon', {
      description: 'This feature is currently under development.',
    });
  };

  return (
    <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-[16px] lg:h-[48px]">
      <div className="flex flex-col items-start gap-[8px] flex-1 min-w-0">
        <div className="flex items-center gap-[8px]">
          <h1 className="type-title-3 text-[20px] leading-[20px] tracking-[0.01em] text-[var(--content-emphasis)]">
            Dashboard
          </h1>
        </div>
        <p className="text-[14px] leading-[20px] font-normal text-[var(--content-subtle)] lg:truncate">
          Here&apos;s your pipeline health and sales activity at a glance.
        </p>
      </div>

      <Button
        onClick={handleCreate}
        className={cn(
          'flex w-full items-center justify-center rounded-[8px] border-0 bg-[var(--btn-primary)] text-[var(--color-gray-50)] shadow-[0px_1px_2px_rgba(53,103,255,0.2)] hover:bg-[var(--btn-primary-hover)] active:translate-y-px',
          'gap-2 px-4 py-3 text-[15px] font-medium leading-5 max-lg:min-h-[48px]',
          'lg:h-[32px] lg:w-[89px] lg:min-h-0 lg:shrink-0 lg:self-center lg:gap-1 lg:px-[10px] lg:py-[8px] lg:text-[14px] lg:leading-4 lg:shadow-none'
        )}
      >
        <Plus className="size-[18px] shrink-0 lg:size-4" strokeWidth={2} />
        <span>Create</span>
      </Button>
    </div>
  );
}
