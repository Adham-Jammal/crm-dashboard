'use client';

import { LayoutGroup, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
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

export function DateFilterTabs({ value, onChange }: DateFilterTabsProps) {
  const handleChange = (period: Period) => {
    if (period !== value) {
      onChange(period);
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
    <>
      <div className="w-full max-w-[599.28px] lg:hidden">
        <label
          htmlFor="dashboard-date-period"
          className="mb-2 block text-[13px] font-[550] leading-5 text-[var(--content-muted)]"
        >
          Date range
        </label>
        <div className="relative">
          <select
            id="dashboard-date-period"
            value={value}
            onChange={(e) => handleChange(e.target.value as Period)}
            className={cn(
              'h-11 w-full min-h-[44px] cursor-default appearance-none rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-default)] py-2 pl-3 pr-11 hover:cursor-pointer',
              'text-[15px] font-[450] leading-5 text-[var(--content-emphasis)]',
              'shadow-[0px_1px_2px_rgba(0,0,0,0.04)] outline-none transition-[box-shadow,border-color]',
              'focus-visible:border-[var(--brand-500)] focus-visible:ring-[3px] focus-visible:ring-[var(--brand-500)]/25',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
          >
            {tabs.map((tab) => (
              <option key={tab.value} value={tab.value}>
                {tab.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-[18px] -translate-y-1/2 text-[var(--content-muted)]"
            strokeWidth={1.75}
            aria-hidden
          />
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-[26px] w-full h-[32px]">
        <div className="relative w-full max-w-[599.28px] h-[32px] overflow-hidden">
          <LayoutGroup id="dashboard-date-tabs">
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
                    'relative flex-1 min-w-0 cursor-default rounded-[6px] flex items-center justify-center whitespace-nowrap hover:cursor-pointer',
                    value === tab.value
                      ? 'h-[27px] px-[12px] text-[#303030]'
                      : 'h-[21px] px-[12px] text-[var(--content-muted)]'
                  )}
                >
                  {value === tab.value && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-[var(--bg-default)] rounded-[6px] shadow-[0px_0px_2px_rgba(0,0,0,0.06),0px_1px_3px_rgba(0,0,0,0.1)]"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 36,
                        mass: 0.75,
                      }}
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
          </LayoutGroup>
        </div>
      </div>
    </>
  );
}
