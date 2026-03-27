'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ProfileSidebar } from './profile-sidebar';
import { SidebarSearch } from './sidebar-search';
import { SidebarNavItems } from './sidebar-nav-items';

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }

    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileOpen]);

  return (
    <>
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[var(--bg-default)] border border-[var(--border-default)] shadow-sm"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5 text-[var(--content-default)]" />
      </button>

      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsMobileOpen(false)} />
      )}

      <aside
        className={cn(
          'fixed bottom-0 left-0 top-0 z-50 box-border flex h-screen w-[224px] min-w-[224px] max-w-[224px] flex-col overflow-visible bg-[#F9FAFB] p-0 transition-transform duration-300',
          'lg:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <button
          type="button"
          className="lg:hidden absolute top-4 right-4 z-10 p-1 rounded hover:bg-[var(--bg-subtle)]"
          onClick={() => setIsMobileOpen(false)}
          aria-label="Close menu"
        >
          <X className="h-5 w-5 text-[var(--content-muted)]" />
        </button>

        <ProfileSidebar profileRef={profileRef} isProfileOpen={isProfileOpen} onToggle={() => setIsProfileOpen((prev) => !prev)} />
        <SidebarSearch />
        <SidebarNavItems pathname={pathname} onCloseMobile={() => setIsMobileOpen(false)} />
      </aside>
    </>
  );
}

