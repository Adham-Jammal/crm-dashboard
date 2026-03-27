'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { bottomItems, navSections } from './nav-data';

type SidebarNavItemsProps = {
  pathname: string;
  onCloseMobile: () => void;
};

export function SidebarNavItems({ pathname, onCloseMobile }: SidebarNavItemsProps) {
  const isActive = (href?: string) => Boolean(href && pathname === href);

  const itemBaseClass = 'flex items-center gap-[8px] px-[8px] h-[32px] w-full rounded-[6px] transition-colors';
  const inactiveIconClass = 'text-[var(--color-stone-500)] group-hover:text-[#6B7280]';
  const inactiveLinkClass = 'text-[var(--content-default)] hover:bg-[var(--border-subtle)]';

  const SidebarIcon = ({
    iconPath,
    colorClassName,
  }: {
    iconPath: string;
    colorClassName: string;
  }) => {
    return (
      <span
        className={cn('h-[16px] w-[16px] shrink-0', colorClassName)}
        style={{
          WebkitMaskImage: `url(${iconPath})`,
          maskImage: `url(${iconPath})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          backgroundColor: 'currentColor',
        }}
        aria-hidden="true"
      />
    );
  };

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-1">
        {navSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-4">
            {section.title && (
              <span className="text-[12px] leading-[12px] font-normal text-[var(--color-gray-500)]">
                {section.title}
              </span>
            )}
            <ul className="mt-1 space-y-0.5">
              {section.items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn(
                        itemBaseClass,
                        'group',
                        isActive(item.href)
                          ? 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)] font-medium'
                          : inactiveLinkClass
                      )}
                      onClick={onCloseMobile}
                    >
                      <SidebarIcon
                        iconPath={item.iconPath}
                        colorClassName={isActive(item.href) ? 'text-[var(--color-brand-700)]' : inactiveIconClass}
                      />
                      <span
                        className={cn(
                          'text-[14px] leading-[16px] font-medium',
                          isActive(item.href) ? '' : 'font-medium'
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={cn(itemBaseClass, 'group', 'text-[14px] leading-[16px] font-medium', inactiveLinkClass)}
                      onClick={onCloseMobile}
                    >
                      <span className="flex items-center gap-[8px]">
                        <SidebarIcon iconPath={item.iconPath} colorClassName={inactiveIconClass} />
                        {item.label}
                      </span>
                      {item.isExpandable && (
                        <ChevronRight className={cn('h-[16px] w-[16px]', inactiveIconClass)} />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="w-full shrink-0 px-3 py-3">
        <ul className="space-y-0.5">
          {bottomItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href || '#'}
                className={cn(
                  itemBaseClass,
                  'group',
                  isActive(item.href)
                    ? 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)] font-medium'
                    : inactiveLinkClass
                )}
                onClick={onCloseMobile}
              >
                <SidebarIcon
                  iconPath={item.iconPath}
                  colorClassName={isActive(item.href) ? 'text-[var(--color-brand-700)]' : inactiveIconClass}
                />
                <span className="text-[14px] leading-[16px] font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
