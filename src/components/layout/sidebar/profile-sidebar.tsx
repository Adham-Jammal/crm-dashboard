'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsUpDown } from 'lucide-react';
import { ProfileDropdown } from './profile-dropdown';

type ProfileSidebarProps = {
  profileRef: React.RefObject<HTMLDivElement | null>;
  isProfileOpen: boolean;
  onToggle: () => void;
};

export function ProfileSidebar({ profileRef, isProfileOpen, onToggle }: ProfileSidebarProps) {
  return (
    <div ref={profileRef} className="relative w-full shrink-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex h-[72px] w-full cursor-default items-center gap-2 pl-3 pr-3 pt-4 pb-3 transition-colors hover:cursor-pointer hover:bg-[var(--bg-subtle)]"
      >
        <div className="relative shrink-0">
          <img
            src="/images/avatar.jpg"
            alt="Lina Rahman"
            width={32}
            height={32}
            className="block size-8 rounded-full object-cover"
          />
          <img
            src="/images/company-logo.png"
            alt="Atlas Estates"
            width={16}
            height={16}
            className="absolute -bottom-1 -right-1 size-4 rounded-full border-[0.8px] border-solid border-[var(--bg-default)] bg-[var(--bg-default)] object-contain"
          />
        </div>

        <div className="flex-1 min-w-0 text-left">
          <p className="type-body-14-md truncate text-[var(--content-default)]">Lina Rahman</p>
          <div className="flex items-center gap-[6px] mt-0.5">
            <span className="type-body-105 truncate text-[#687287]">Atlas Estates</span>
            <span
              className="shrink-0 rounded bg-[var(--brand-bg-subtle)] text-[var(--color-brand-900)] px-1.5"
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontWeight: 500,
                fontSize: '9.75px',
                lineHeight: '9.75px',
                paddingTop: '3px',
                paddingBottom: '3px',
              }}
            >
              Pro
            </span>
          </div>
        </div>

        <ChevronsUpDown className="h-4 w-4 shrink-0 text-[#8D8F93]" />
      </button>

      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-0 z-[70]"
          >
            <ProfileDropdown />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
