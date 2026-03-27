'use client';

import Image from 'next/image';
import { Bell, HelpCircle, LogOut, User } from 'lucide-react';

const ROW = 'w-full h-[30.75px] rounded-[10px] flex items-center gap-[9.99px] pl-[7.99279px] pr-[7.99279px] hover:bg-[var(--bg-subtle)] transition-colors';
const ICON = 'h-[13.99px] w-[13.99px] text-[#909BB2] shrink-0';
const LABEL = 'text-center text-[12.5px] leading-[19px] text-[#5A6478] truncate';

export function ProfileDropdown() {
  return (
    <div className="w-[240px] h-[233.27px] bg-[var(--bg-default)] rounded-[14px] border border-[#E8EBF2] shadow-[0px_-6px_28px_rgba(18,32,76,0.1),0px_-1px_4px_rgba(18,32,76,0.05)] overflow-hidden">

      <div className="h-[56.5px] w-[229.71px] ml-[0.77px] pt-[11.9952px] pr-[11.9952px] pb-[0.769231px] pl-[11.9952px] border-b-[0.769231px] border-[#F0F1F5]">
        <div className="flex items-center gap-[8px] w-[205.72px] h-[33.75px]">
          <div className="relative flex flex-col items-start w-[31.49px] min-w-[31.49px] max-w-[31.49px] h-[32px]">
            <div className="w-[31.49px] h-[32px] rounded-[8.17794px] border-[0.6px] border-solid border-[#D7D7D7] overflow-hidden">
              <Image
                src="/images/dropdown-logo.png"
                alt="Atlas Estates"
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="min-w-0">
            <p
              className="text-[12.5px] leading-[19px] font-bold text-[#12204C] truncate"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              Atlas Estates
            </p>
            <p className="text-[10px] leading-[15px] text-[#A0A9BD] truncate">
              Business · 12 members
            </p>
          </div>
        </div>
      </div>

      {/* ── Online / Active status ── */}
      <div className="mx-[0.77px] border-t-[0.769231px] border-[#F0F1F5]" />
      <div className="ml-[6.77px] w-[217.72px] h-[30.75px] rounded-[10px] flex items-center justify-between pl-[7.99279px] pr-[9.35px] my-[5px]">
        <div className="flex items-center gap-[9.99px]">
          <span className="h-[8.99px] w-[8.99px] rounded-full bg-[#188540] shrink-0" />
          <span className="text-[12.5px] leading-[19px] text-[#5A6478]">Online</span>
        </div>
        <div className="flex items-center justify-center h-[16px] w-[43px] bg-[#F0FDF4] rounded-[4px] px-[5px] py-[1px]">
          <span
            className="text-[9px] leading-[14px] font-bold text-[#188540]"
            style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
          >
            ACTIVE
          </span>
        </div>
      </div>
      <div className="mx-[0.77px] border-t-[0.769231px] border-[#F0F1F5]" />

      {/* ── Action rows ── */}
      <div className="pt-[2.7644px] pb-0 px-[5.9976px]">
        <div className="flex flex-col gap-[2px]">

          <button type="button" className={ROW}>
            <User className={ICON} />
            <span className={`w-[56.66px] ${LABEL}`}>My Profile</span>
          </button>

          <button type="button" className={`${ROW} relative`}>
            <Bell className={ICON} />
            <span className={`w-[73.5px] ${LABEL}`}>Notifications</span>
            <span className="absolute top-[7.495px] right-[13.99px] flex items-center justify-center h-[16px] w-[16px] rounded-[20px] bg-[#F9E3E2] text-[#73321B] text-[12px] leading-[12px] font-semibold">
              2
            </span>
          </button>

          <button type="button" className={ROW}>
            <HelpCircle className={ICON} />
            <span className={`w-[86.54px] ${LABEL}`}>Help & Support</span>
          </button>

        </div>

        {/* ── Sign out ── */}
        <div className="h-[39.51px] border-t-[0.769231px] border-[#F0F1F5] pt-[2.7644px] px-[5.9976px]">
          <button type="button" className={ROW}>
            <LogOut className={ICON} />
            <span className={`w-[47.14px] ${LABEL}`}>Sign out</span>
          </button>
        </div>
      </div>

    </div>
  );
}
