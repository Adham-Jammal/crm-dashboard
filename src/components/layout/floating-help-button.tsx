import { HelpCircle } from 'lucide-react';

export function FloatingHelpButton() {
  return (
    <button
      type="button"
      aria-label="Help"
      className="fixed bottom-[26px] right-[21px] z-50 box-border flex h-8 w-8 flex-col items-center justify-center rounded-[999px] bg-[#2E2E2E] p-0"
    >
      <HelpCircle
        className="h-4 w-4 shrink-0 text-white"
        strokeWidth={1.5}
        aria-hidden
      />
    </button>
  );
}
