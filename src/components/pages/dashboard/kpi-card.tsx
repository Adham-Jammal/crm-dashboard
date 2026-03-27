'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/use-animated-number';
import { DASH_EASE } from '@/lib/dashboard-motion';
import { Badge } from '@/components/ui/badge';
import { SparklineChart } from './sparkline-chart';
import type { DashboardKPI } from '@/types/dashboard';

interface KPICardProps {
  kpi: DashboardKPI;
  index?: number;
}

function PlainKpiValue({ value, delayMs }: { value: string; delayMs: number }) {
  const n = parseInt(value, 10);
  const animated = useAnimatedNumber(n, { delayMs, durationMs: 880 });
  return (
    <span className="text-[16px] leading-[20px] font-[650] text-[var(--color-black)] tabular-nums">
      {animated}
    </span>
  );
}

function FormattedKpiValue({ value, delayMs }: { value: string; delayMs: number }) {
  return (
    <motion.span
      className="text-[16px] leading-[20px] font-[650] text-[var(--color-black)]"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: DASH_EASE, delay: delayMs / 1000 }}
    >
      {value}
    </motion.span>
  );
}

function TrendPercent({
  absTrend,
  isPositive,
  delayMs,
  trendColor,
  TrendIcon,
}: {
  absTrend: number;
  isPositive: boolean;
  delayMs: number;
  trendColor: string;
  TrendIcon: typeof TrendingUp;
}) {
  const animated = useAnimatedNumber(absTrend, { delayMs, durationMs: 720, decimals: 1 });
  return (
    <Badge
      variant="secondary"
      className="inline-flex items-center justify-center gap-[2.33px] h-[14.67px] min-w-[54.56px] rounded-full px-[3.11111px] py-[2.33333px] tabular-nums border-0"
      style={{ backgroundColor: isPositive ? 'var(--positive-bg)' : 'var(--bg-error)' }}
    >
      <TrendIcon className="h-[10px] w-[10px]" style={{ color: trendColor }} />
      <span className="text-[10px] leading-[8px] font-semibold" style={{ color: trendColor }}>
        {isPositive ? '+' : '-'}
        {animated}%
      </span>
    </Badge>
  );
}

export function KPICard({ kpi, index = 0 }: KPICardProps) {
  const isPositive = kpi.trendDirection === 'up';
  const trendColor = isPositive ? '#188540' : '#CA3A31';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const plainValue = /^\d+$/.test(kpi.value.trim());
  const valueDelayMs = 140 + index * 75;
  const trendDelayMs = 220 + index * 75;

  return (
    <div className="w-full h-[58px] rounded-[12px] bg-[var(--bg-default)] shadow-[inset_1px_0px_0px_rgba(0,0,0,0.03),inset_-1px_0px_0px_rgba(0,0,0,0.03),inset_0px_-1px_0px_rgba(0,0,0,0.07),inset_0px_1px_0px_rgba(204,204,204,0.4)]">
      <div className="h-full flex items-center justify-between px-[16px] py-[12px] gap-[8px]">
        <div className="flex items-center gap-[8px] h-[29px]">
          <div className="flex flex-col justify-center items-start h-[29px]">
            <p className="text-[12px] leading-[20px] font-[450] text-[#5F5F5F]">{kpi.label}</p>
            <p className="text-[16px] leading-[20px] font-[650] text-[var(--color-black)]">
              {plainValue ? (
                <PlainKpiValue value={kpi.value} delayMs={valueDelayMs} />
              ) : (
                <FormattedKpiValue value={kpi.value} delayMs={valueDelayMs} />
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-end h-[34px] gap-[6px]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: DASH_EASE, delay: index * 0.05 + 0.14 }}
          >
            <SparklineChart
              data={kpi.sparklineData}
              color={trendColor}
              className="w-[55px] h-[16.65px]"
              strokeWidth={1.04128}
            />
          </motion.div>
          <TrendPercent
            absTrend={Math.abs(kpi.trend)}
            isPositive={isPositive}
            delayMs={trendDelayMs}
            trendColor={trendColor}
            TrendIcon={TrendIcon}
          />
        </div>
      </div>
    </div>
  );
}
