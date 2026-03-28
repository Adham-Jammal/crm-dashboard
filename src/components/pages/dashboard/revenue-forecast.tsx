'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/use-animated-number';
import { DASH_EASE, revenueInner } from '@/lib/dashboard-motion';
import type { RevenueData } from '@/types/dashboard';

function useMaxLg() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia('(max-width: 1023px)');
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia('(max-width: 1023px)').matches,
    () => false
  );
}

interface RevenueForecastProps {
  data: RevenueData;
}

function parseAedTotalString(total: string): number | null {
  const digits = total.replace(/[^\d]/g, '');
  if (!digits) return null;
  const n = parseInt(digits, 10);
  return Number.isFinite(n) ? n : null;
}

function RevenueTotalNumeric({ n, delayMs }: { n: number; delayMs: number }) {
  const animated = useAnimatedNumber(n, { delayMs, durationMs: 920 });
  return (
    <span
      className="text-[22px] leading-[24px] font-bold tracking-[-0.45px] text-[var(--heading-primary)] tabular-nums lg:text-[28px] lg:leading-[28px] lg:tracking-[-0.7px]"
      style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
    >
      AED {animated.toLocaleString('en-US')}
    </span>
  );
}

function RevenueTotalFallback({ total, delayMs }: { total: string; delayMs: number }) {
  return (
    <motion.span
      className="text-[22px] leading-[24px] font-bold tracking-[-0.45px] text-[var(--heading-primary)] lg:text-[28px] lg:leading-[28px] lg:tracking-[-0.7px]"
      style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: DASH_EASE, delay: delayMs / 1000 }}
    >
      {total}
    </motion.span>
  );
}

function RevenueTotalAnimated({ total, delayMs }: { total: string; delayMs: number }) {
  const n = useMemo(() => parseAedTotalString(total), [total]);
  if (n === null) {
    return <RevenueTotalFallback total={total} delayMs={delayMs} />;
  }
  return <RevenueTotalNumeric n={n} delayMs={delayMs} />;
}

function RevenueTrendAnimated({ trend, delayMs }: { trend: number; delayMs: number }) {
  const animated = useAnimatedNumber(Math.abs(trend), { delayMs, durationMs: 780, decimals: 1 });
  const sign = trend >= 0 ? '+' : '-';
  return (
    <span className="text-[10px] leading-[8px] font-semibold text-[var(--positive-text)]">
      {sign}
      {animated}%
    </span>
  );
}

export function RevenueForecast({ data }: RevenueForecastProps) {
  const isCompact = useMaxLg();
  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `AED ${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `AED ${(value / 1000).toFixed(0)}K`;
    }
    return `AED ${value}`;
  };

  return (
    <motion.div
      className="w-full h-auto xl:h-[347.98px] bg-[var(--bg-default)] border-[0.769231px] border-[var(--card-border)] rounded-[14px]"
      variants={revenueInner.container}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={revenueInner.block} className="px-3 pt-3 lg:px-[20.76px] lg:pt-[15px]">
        <div className="flex items-center justify-between h-[30px]">
          <h3 className="text-[14px] leading-[21px] font-normal text-[#686868]">Revenue Forecast</h3>
          <button type="button" className="flex items-center gap-[3.44px] text-[var(--brand-bg-default)]">
            <span
              className="text-[12px] leading-[18px] font-semibold"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              Report
            </span>
            <ArrowUpRight className="h-[12px] w-[12px]" />
          </button>
        </div>
      </motion.div>

      <motion.div variants={revenueInner.block} className="px-3 lg:px-[20.76px]">
        <div className="mt-[4px] flex flex-wrap items-end gap-x-[10px] gap-y-1 lg:flex-nowrap">
          <RevenueTotalAnimated total={data.total} delayMs={120} />
          <div className="flex items-center gap-[4px] h-[14.67px]">
            <span className="inline-flex items-center gap-[2.33px] h-[14.67px] px-[3.11111px] py-[2.33333px] rounded-full bg-[var(--positive-bg)]">
              <TrendingUp className="h-[10px] w-[10px] text-[var(--positive-text)]" />
              <RevenueTrendAnimated trend={data.trend} delayMs={220} />
            </span>
            <span className="text-[12px] leading-[18px] text-[var(--text-tertiary)] pb-[2px]">vs last year</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={revenueInner.block} className="px-3 lg:px-[20.76px]">
        <div className="mt-[10px] flex h-auto min-h-[16.49px] flex-wrap items-center gap-x-[19.99px] gap-y-2 lg:h-[16.49px] lg:flex-nowrap">
          <div className="flex items-center gap-[6px]">
            <span className="w-[12px] h-[2.99px] rounded-full bg-[var(--brand-bg-default)]" />
            <span
              className="text-[11px] leading-[16px] text-[var(--text-secondary)]"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              This year
            </span>
          </div>
          <div className="flex items-center gap-[6px]">
            <span className="w-[12px] h-[2.99px] rounded-full bg-[var(--card-border)]" />
            <span
              className="text-[11px] leading-[16px] text-[var(--text-secondary)]"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              Last year
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={revenueInner.chart} className="mt-3 h-[176px] min-h-0 px-2 lg:mt-[15px] lg:h-[207px] lg:px-[21px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data.data}
            margin={
              isCompact
                ? { top: 4, right: 0, left: 0, bottom: 2 }
                : { top: 0, right: 4, left: 8, bottom: 0 }
            }
          >
            <defs>
              <linearGradient id="thisYearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3567FF" stopOpacity={0.072} />
                <stop offset="100%" stopColor="#3567FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="lastYearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D1D5E0" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#9CA3AF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-divider)" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: isCompact ? 10 : 10.9993, fill: 'var(--text-tertiary)' }}
              dy={isCompact ? 6 : 10}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: isCompact ? 9.5 : 10.9993, fill: 'var(--text-tertiary)' }}
              tickFormatter={formatValue}
              dx={isCompact ? -2 : -6}
              width={isCompact ? 44 : 56}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-default)',
                border: '1px solid var(--border-default)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value) => [formatValue(Number(value)), '']}
              labelStyle={{ color: 'var(--content-emphasis)', fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="lastYear"
              stroke="#D1D5E0"
              strokeWidth={1.5}
              fill="url(#lastYearGradient)"
              name="Last year"
            />
            <Area
              type="monotone"
              dataKey="thisYear"
              stroke="#338DF9"
              strokeWidth={1.99988}
              fill="url(#thisYearGradient)"
              name="This year"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
