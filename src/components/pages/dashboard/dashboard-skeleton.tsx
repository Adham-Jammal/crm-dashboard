'use client';

import { Skeleton } from '@/components/ui/skeleton';

const kpiShell =
  'h-[58px] w-full rounded-[12px] bg-[var(--bg-default)] shadow-[inset_1px_0px_0px_rgba(0,0,0,0.03),inset_-1px_0px_0px_rgba(0,0,0,0.03),inset_0px_-1px_0px_rgba(0,0,0,0.07),inset_0px_1px_0px_rgba(204,204,204,0.4)]';

const pipelineShell =
  'w-full h-[374px] rounded-[12px] bg-[var(--bg-default)] shadow-[inset_1px_0px_0px_rgba(0,0,0,0.03),inset_-1px_0px_0px_rgba(0,0,0,0.03),inset_0px_-1px_0px_rgba(0,0,0,0.07),inset_0px_1px_0px_rgba(204,204,204,0.4)]';

const borderedCard = 'border-[0.769231px] border-[var(--card-border)] rounded-[14px] bg-[var(--bg-default)]';

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex h-[48px] items-center gap-[16px]">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-[8px]">
          <Skeleton className="h-5 w-[140px] rounded-md" />
          <Skeleton className="h-[14px] w-full max-w-[420px] rounded-md" />
        </div>
        <Skeleton className="h-8 w-[89px] shrink-0 rounded-[8px]" />
      </div>

      <div className="flex h-[32px] w-full items-center gap-[26px]">
        <div className="relative h-[32px] w-full max-w-[599.28px]">
          <div className="absolute left-0 top-0 flex h-[35px] w-full max-w-[558px] items-center rounded-[10px] bg-[var(--bg-subtle)] p-[4px]">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex min-w-0 flex-1 justify-center px-3">
                <Skeleton className="h-[21px] w-full max-w-[72px] rounded-[6px]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`${kpiShell} flex items-center justify-between px-4 py-3`}>
            <div className="flex h-[29px] flex-col justify-center gap-0.5">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-24" />
            </div>
            <div className="flex h-[34px] flex-col items-end justify-center gap-[6px]">
              <Skeleton className="h-[16.65px] w-[55px] rounded-sm" />
              <Skeleton className="h-[14.67px] w-[54.56px] rounded-full" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid w-full grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.795fr)_minmax(360px,1fr)] xl:gap-[26px]">
        <div className="space-y-6 xl:space-y-[26px]">
          <div className={`w-full h-auto xl:h-[347.98px] ${borderedCard}`}>
            <div className="px-[20.76px] pt-[15px]">
              <div className="flex h-[30px] items-center justify-between">
                <Skeleton className="h-[21px] w-[120px]" />
                <Skeleton className="h-[18px] w-[72px] rounded-md" />
              </div>
              <div className="mt-[4px] flex items-end gap-[10px]">
                <Skeleton className="h-7 w-[200px]" />
                <Skeleton className="h-[14.67px] w-[100px] rounded-full" />
              </div>
              <div className="mt-[10px] flex h-[16.49px] items-center gap-[19.99px]">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <div className="mt-[15px] h-[207px] px-[21px]">
              <Skeleton className="h-full w-full rounded-md" />
            </div>
          </div>

          <div className={`${pipelineShell} flex flex-col gap-[26px] p-[20px]`}>
            <div className="flex w-full flex-col gap-[4px]">
              <div className="flex h-[21px] w-full items-center justify-between">
                <Skeleton className="h-[21px] w-[140px]" />
                <Skeleton className="h-[18px] w-[72px]" />
              </div>
              <Skeleton className="h-[18px] w-full max-w-[380px]" />
            </div>
            <div className="flex w-full flex-col gap-[15px]">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="relative h-[29.99px] w-full">
                  <Skeleton className="absolute left-0 top-[6px] h-[17.99px] w-[88px] rounded-sm" />
                  <Skeleton className="absolute left-[100px] right-0 top-0 h-[30px] rounded-[8px]" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 xl:space-y-[26px]">
          <div className={`w-full h-auto xl:h-[347.98px] overflow-hidden ${borderedCard}`}>
            <div className="h-[51px] border-b-[0.769231px] border-[var(--card-divider)] px-[19.988px] pb-[0.769231px] pt-[15.9976px]">
              <Skeleton className="h-[20.79px] w-[120px]" />
            </div>
            <div className="xl:h-[253px] overflow-hidden">
              <div className="h-[36.75px] border-b-[0.769231px] border-[var(--card-divider)] bg-[var(--card-bg-tinted)] px-[19.99px]">
                <Skeleton className="mt-2 h-3 w-20" />
              </div>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="relative flex h-[62.46px] items-start gap-3 border-b-[0.769231px] border-[var(--card-divider)] pl-[19.99px] pr-4 pt-3"
                >
                  <Skeleton className="h-[27.99px] w-[27.99px] shrink-0 rounded-full" />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <Skeleton className="h-[18px] w-full max-w-[280px]" />
                    <Skeleton className="mt-2 h-3 w-24" />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-[43px] border-t-[0.769231px] border-[var(--card-divider)] px-[19.988px] pt-[12.7644px]">
              <Skeleton className="mx-auto h-[18px] w-[180px]" />
            </div>
          </div>

          <div className={`h-auto xl:h-[677.82px] w-full overflow-hidden ${borderedCard}`}>
            <div className="h-[85px] border-b-[0.769231px] border-[var(--card-divider)] px-[19.988px] pb-[0.769231px] pt-[15.9976px]">
              <div className="flex h-[29.99px] items-center justify-between">
                <Skeleton className="h-[21px] w-[160px]" />
                <Skeleton className="h-[29.99px] w-[93.21px] rounded-[10px]" />
              </div>
              <div className="mt-2 flex h-[15px] items-center gap-[7.99px]">
                <Skeleton className="h-[6px] flex-1 rounded-full" />
                <Skeleton className="h-[15px] w-14" />
              </div>
            </div>
            <div className="xl:h-[591px]">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex h-[65.94px] items-start gap-[12px] border-b-[0.769231px] border-[var(--card-divider)] px-[19.988px] pt-[11.9952px]"
                >
                  <Skeleton className="mt-px h-[17.99px] w-[17.99px] shrink-0 rounded-full" />
                  <div className="min-w-0 flex-1 pt-[1.9952px]">
                    <Skeleton className="h-[18px] w-full max-w-[320px]" />
                    <div className="mt-1 flex gap-2">
                      <Skeleton className="h-3 w-28" />
                      <Skeleton className="h-[17px] w-12 rounded-full" />
                    </div>
                  </div>
                  <Skeleton className="h-[17px] w-10 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
