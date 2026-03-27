'use client';

import type { ActivityEntry as ActivityEntryType } from '@/types/dashboard';

interface ActivityEntryProps {
  entry: ActivityEntryType;
}

const iconSrcMap: Record<ActivityEntryType['icon'], string> = {
  lead: '/icons/activity_feed_section/assigned-role.svg',
  deal: '/icons/activity_feed_section/system-transfer.svg',
  call: '/icons/activity_feed_section/call.svg',
  email: '/icons/activity_feed_section/call.svg',
  note: '/icons/activity_feed_section/system-transfer.svg',
  task: '/icons/activity_feed_section/assigned-role.svg',
  commission: '/icons/activity_feed_section/system-transfer.svg',
};

const iconBgMap = {
  lead: 'bg-[#FAFAFA] text-[#686868]',
  deal: 'bg-[#FAFAFA] text-[#686868]',
  call: 'bg-[#FAFAFA] text-[#686868]',
  email: 'bg-[var(--card-bg-section)] text-[var(--color-brand-900)]',
  note: 'bg-[#EAF4FF] text-[var(--brand-bg-default)]',
  task: 'bg-[var(--positive-bg)] text-[#22C55E]',
  commission: 'bg-[#FFF8ED] text-[#E8A838]',
};

export function ActivityEntry({ entry }: ActivityEntryProps) {
  const iconSrc = iconSrcMap[entry.icon];
  const iconStyle = iconBgMap[entry.icon] || 'bg-gray-100 text-gray-600';

  const renderMessage = () => {
    const message = entry.message;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    entry.highlights.forEach((highlight, i) => {
      const index = message.indexOf(highlight.text, lastIndex);
      if (index !== -1) {
        if (index > lastIndex) {
          parts.push(message.slice(lastIndex, index));
        }
        parts.push(
          <span
            key={i}
            className={
              highlight.type === 'person'
                ? 'text-[var(--brand-bg-default)] font-medium'
                : highlight.type === 'stage'
                  ? 'text-[var(--brand-bg-default)] font-medium'
                  : 'text-[var(--content-emphasis)] font-medium'
            }
          >
            {highlight.text}
          </span>
        );
        lastIndex = index + highlight.text.length;
      }
    });

    if (lastIndex < message.length) {
      parts.push(message.slice(lastIndex));
    }

    return parts.length > 0 ? parts : message;
  };

  return (
    <div className="relative h-[62.46px]">
      <div className={`absolute left-[19.99px] top-[12px] h-[27.99px] w-[27.99px] rounded-full flex items-center justify-center shadow-[0px_0px_0px_3px_var(--bg-default)] ${iconStyle}`}>
        <img src={iconSrc} alt="" className="h-[12.99px] w-[12.99px] object-contain" />
      </div>

      <div className="absolute left-[59.98px] top-[12px] w-[296.05px]">
        <p className="text-[12px] leading-[18px] font-semibold text-[var(--heading-primary)] truncate">
          {renderMessage()}
        </p>
        <p className="mt-[2px] text-[11px] leading-[16px] font-normal text-[var(--text-tertiary)]">
          {entry.relativeTime}
        </p>
      </div>
    </div>
  );
}
