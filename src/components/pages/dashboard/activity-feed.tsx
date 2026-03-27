'use client';

import { ArrowUpRight } from 'lucide-react';
import { ActivityEntry } from './activity-entry';
import type { ActivitiesData } from '@/types/dashboard';

interface ActivityFeedProps {
  data: ActivitiesData;
}

export function ActivityFeed({ data }: ActivityFeedProps) {
  return (
    <div className="w-full h-auto xl:h-[347.98px] bg-[var(--bg-default)] border-[0.769231px] border-[var(--card-border)] rounded-[14px] overflow-hidden flex flex-col">
      <div className="h-[51px] shrink-0 px-[19.988px] pt-[15.9976px] pb-[0.769231px] border-b-[0.769231px] border-[var(--card-divider)]">
        <div className="h-[20.79px] flex items-center justify-between">
          <h3
            className="text-[16px] leading-[21px] font-medium text-[var(--heading-primary)]"
            style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
          >
            Activity Feed
          </h3>
        </div>
      </div>

      <div className="flex-1 min-h-0 xl:h-[253px] overflow-hidden">
        {data.groups.map((group) => (
          <div key={group.label} className="w-full">
            <div className="h-[36.75px] bg-[var(--card-bg-tinted)] border-b-[0.769231px] border-[var(--card-divider)] flex items-center px-[19.99px]">
              <p
                className="text-[10px] leading-[15px] font-bold uppercase tracking-[0.5px] text-[var(--text-tertiary)]"
                style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
              >
                {group.label}
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-[32.99px] top-0 w-[1px] h-full bg-[var(--card-border)]" />
              {group.entries.map((entry) => (
                <ActivityEntry key={entry.id} entry={entry} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="h-[43px] shrink-0 px-[19.988px] pt-[12.7644px] border-t-[0.769231px] border-[var(--card-divider)]">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-[4px] text-[var(--link-default)]"
        >
          <span
            className="text-[12px] leading-[18px] font-semibold"
            style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
          >
            View full activity log
          </span>
          <ArrowUpRight className="h-[12px] w-[12px]" />
        </button>
      </div>
    </div>
  );
}
