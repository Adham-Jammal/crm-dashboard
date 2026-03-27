'use client';

import { Info, X } from 'lucide-react';
import { Toaster } from 'sonner';
import { cn } from '@/lib/utils';

const ELEVATION_LOW =
  'shadow-[0px_1px_1px_rgba(0,0,0,0.07),0px_1px_2px_rgba(0,0,0,0.08),0px_2px_2px_rgba(0,0,0,0.1),0px_0px_8px_rgba(0,0,0,0.05)]';

export function SonnerToaster() {
  return (
    <Toaster
      position="bottom-right"
      closeButton
      visibleToasts={3}
      gap={8}
      toastOptions={{
        unstyled: true,
        duration: 4000,
        classNames: {
          toast: cn(
            'sonner-figma group flex min-h-[36px] flex-row items-center gap-2 rounded-[6px] border-0 py-0 pl-4 pr-3',
            ELEVATION_LOW,
            'bg-[#101010] text-[#F9FAFB]',
            'font-[family-name:var(--font-inter)]'
          ),
          error: '!bg-[#F9E3E2] !text-[#752522]',
          info: 'bg-[#101010] text-[#F9FAFB]',
          success: 'bg-[#101010] text-[#F9FAFB]',
          default: 'bg-[#101010] text-[#F9FAFB]',
          warning: 'bg-[#101010] text-[#F9FAFB]',
          content: 'flex min-w-0 flex-1 flex-col justify-center gap-0.5 pr-1',
          title: 'text-[14px] font-semibold leading-4 text-inherit',
          description: 'text-[13px] font-normal leading-[18px] text-[#A0A9BD]',
          actionButton:
            'inline-flex cursor-pointer items-center gap-2 rounded-none bg-transparent p-1 text-[14px] font-medium leading-4 text-[#FFFFFF] hover:opacity-90',
          closeButton:
            'relative left-auto right-auto top-auto ml-auto flex h-4 w-4 shrink-0 -translate-y-0 items-center justify-center rounded-none border-0 bg-transparent p-0 text-[#F9FAFB] shadow-none hover:bg-transparent hover:opacity-80 [&_svg]:size-4 [&_svg]:stroke-[1.5]',
          icon: 'm-0 flex h-4 w-4 shrink-0 items-center justify-center [&_svg]:size-4',
        },
      }}
      icons={{
        info: <Info className="size-4 text-[#F9FAFB]" strokeWidth={1.5} aria-hidden />,
        success: <Info className="size-4 text-[#F9FAFB]" strokeWidth={1.5} aria-hidden />,
        error: <Info className="size-4 text-[#101010]" strokeWidth={1.5} aria-hidden />,
        warning: <Info className="size-4 text-[#F9FAFB]" strokeWidth={1.5} aria-hidden />,
        close: <X className="size-4 text-inherit" strokeWidth={1.5} aria-hidden />,
      }}
    />
  );
}
