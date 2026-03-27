'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { Period } from '@/types/dashboard';

interface DateFilterTabsProps {
  value: Period;
  onChange: (period: Period) => void;
}

const tabs: { label: string; value: Period }[] = [
  { label: 'Today', value: 'today' },
  { label: 'This Week', value: 'this_week' },
  { label: 'This Month', value: 'this_month' },
  { label: 'This Quarter', value: 'this_quarter' },
  { label: 'This Year', value: 'this_year' },
  { label: 'Custom', value: 'custom' },
];

const periodLabels: Record<Period, string> = {
  today: 'Today',
  this_week: 'This Week',
  this_month: 'This Month',
  this_quarter: 'This Quarter',
  this_year: 'This Year',
  custom: 'Custom',
};

export function DateFilterTabs({ value, onChange }: DateFilterTabsProps) {
  const handleChange = (period: Period) => {
    if (period !== value) {
      onChange(period);
      toast.info(`Dashboard updated to ${periodLabels[period]}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const nextIndex =
      e.key === 'ArrowRight' ? (index + 1) % tabs.length
      : e.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length
      : null;

    if (nextIndex !== null) {
      e.preventDefault();
      handleChange(tabs[nextIndex].value);
      const btn = (e.currentTarget.parentElement?.children[nextIndex] as HTMLElement | undefined);
      btn?.focus();
    }
  };

  return (
    <div className="flex items-center gap-[26px] w-full h-[32px]">
      <div className="relative w-full max-w-[599.28px] h-[32px] overflow-hidden">
        <div
          role="tablist"
          aria-label="Date filter"
          className="absolute left-0 top-0 w-full max-w-[558px] h-[35px] bg-[var(--bg-subtle)] rounded-[10px] p-[4px] flex items-center"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.value}
              role="tab"
              aria-selected={value === tab.value}
              tabIndex={value === tab.value ? 0 : -1}
              type="button"
              onClick={() => handleChange(tab.value)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={cn(
                'relative flex-1 min-w-0 rounded-[6px] flex items-center justify-center whitespace-nowrap',
                value === tab.value
                  ? 'h-[27px] px-[12px] text-[#303030]'
                  : 'h-[21px] px-[12px] text-[var(--content-muted)]'
              )}
            >
              {value === tab.value && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[var(--bg-default)] rounded-[6px] shadow-[0px_0px_2px_rgba(0,0,0,0.06),0px_1px_3px_rgba(0,0,0,0.1)]"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                />
              )}
              <span
                className={cn(
                  'relative z-10 text-[13px] leading-[20px]',
                  value === tab.value ? 'font-[450]' : 'font-[550]'
                )}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
