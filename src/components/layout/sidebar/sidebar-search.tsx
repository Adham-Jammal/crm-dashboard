'use client';

import { Search } from 'lucide-react';

export function SidebarSearch() {
  return (
    <div className="w-full shrink-0 px-3 py-1">
      <div className="flex items-center gap-[7.99px] h-[35px] bg-[var(--bg-default)] border-[0.769231px] border-solid border-[var(--border-subtle)] rounded-lg px-[6px]">
        <Search className="h-[13.99px] w-[13.99px] text-[var(--content-muted)] shrink-0" />
        <input
          type="text"
          placeholder="Search"
          className="flex-1 min-w-0 bg-transparent text-[13px] leading-[16px] text-[var(--content-default)] placeholder:text-[var(--content-muted)] focus:outline-none h-[19px]"
        />
        <div className="flex items-center gap-[2.99px] shrink-0">
          <kbd className="inline-flex items-end justify-center h-[17.52px] w-[17.54px] rounded-[4px] text-[10px] leading-[12px] font-bold text-[var(--content-muted)] bg-[var(--bg-default)] border-[0.769231px] border-solid border-[var(--border-default)]">
            ⌘
          </kbd>
          <kbd className="inline-flex items-center justify-center h-[17.52px] w-[17.54px] rounded-[4px] text-[10px] leading-[12px] font-bold text-[var(--content-muted)] bg-[var(--bg-default)] border-[0.769231px] border-solid border-[var(--border-default)]">
            K
          </kbd>
        </div>
      </div>
    </div>
  );
}

