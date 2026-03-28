'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DASH_EASE, pipelineInner } from '@/lib/dashboard-motion';
import type { PipelineData } from '@/types/dashboard';

interface PipelineSummaryProps {
  data: PipelineData;
}

const stageColors: Record<string, string> = {
  'New Lead': 'bg-[var(--color-brand-800)]',
  Contacted: 'bg-[var(--color-brand-800)]',
  Qualified: 'bg-[linear-gradient(90deg,var(--color-brand-900)_0%,#314174_21.15%,#3F5188_37.98%)]',
  Proposal: 'bg-[linear-gradient(90deg,var(--color-brand-900)_0%,#314174_21.15%,#3F5188_37.98%)]',
  Negotiation: 'bg-[linear-gradient(0deg,#E3F6E6,#E3F6E6),linear-gradient(270deg,#34A25D_0%,#188540_100%)]',
  'Closed Won': 'bg-[linear-gradient(0deg,#E3F6E6,#E3F6E6),linear-gradient(270deg,#34A25D_0%,#188540_100%)]',
};

type StageRowProps = {
  stage: PipelineData['stages'][number];
  widthPercent: number;
  index: number;
};

function PipelineStageRow({ stage, widthPercent, index }: StageRowProps) {
  const prefersReduced = useReducedMotion();
  const colorClass = stageColors[stage.stage] || 'bg-[var(--color-brand-800)]';
  const labelText = stage.stage === 'Closed Won' ? stage.currency.replace('AED', '$') : stage.currency;
  const formatValue = (value: number, currency: string) => {
    if (value >= 1000000) {
      return `${currency} ${(value / 1000000).toFixed(2)}M`;
    }
    if (value >= 1000) {
      return `${currency} ${(value / 1000).toFixed(0)}K`;
    }
    return `${currency} ${value}`;
  };
  const valueText =
    stage.stage === 'New Lead' || stage.stage === 'Contacted' || stage.stage === 'Qualified' || stage.stage === 'Proposal'
      ? formatValue(stage.value, stage.currency)
      : `${labelText}${Math.round(stage.value / 1000)}K`;
  const isLight = stage.stage === 'Negotiation' || stage.stage === 'Closed Won';

  return (
    <motion.div variants={pipelineInner.row} className="relative h-[29.99px] w-full">
      <div className="absolute left-0 top-[6px] h-[17.99px] w-[72px] lg:w-[88px]">
        <span className="block text-right text-[11px] font-medium leading-[16px] text-[#3D4A65] lg:text-[12px] lg:leading-[18px]">
          {stage.stage}
        </span>
      </div>

      <div className="absolute left-[80px] right-0 top-0 h-[30px] rounded-[8px] bg-[var(--card-bg-section)] overflow-hidden lg:left-[100px]">
        <motion.div
          className={`flex h-[29.99px] min-w-[56px] max-w-full items-center rounded-[8px] pl-0.5 lg:min-w-[70px] lg:pl-[3px] ${colorClass}`}
          initial={prefersReduced ? { width: `${widthPercent}%` } : { width: '0%' }}
          animate={{ width: `${widthPercent}%` }}
          transition={{
            duration: prefersReduced ? 0 : 0.68,
            ease: DASH_EASE,
            delay: prefersReduced ? 0 : 0.05 * index,
          }}
        >
          <div className="h-[24px] rounded-[8px] bg-[rgba(255,255,255,0.2)] px-[6px] py-[3px] flex items-center gap-[8px]">
            <span
              className={`text-[12px] leading-[18px] font-bold ${isLight ? 'text-[#272727]' : 'text-[var(--color-white)]'}`}
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              {stage.count}
            </span>
            <span
              className={`text-[11px] leading-[16px] font-medium ${isLight ? 'text-[rgba(39,39,39,0.7)]' : 'text-[rgba(255,255,255,0.7)]'}`}
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              {valueText}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function PipelineSummary({ data }: PipelineSummaryProps) {
  const maxValue = Math.max(...data.stages.map((s) => s.value));

  return (
    <div className="flex h-[374px] w-full flex-col gap-5 rounded-[12px] bg-[var(--bg-default)] p-3 shadow-[inset_1px_0px_0px_rgba(0,0,0,0.03),inset_-1px_0px_0px_rgba(0,0,0,0.03),inset_0px_-1px_0px_rgba(0,0,0,0.07),inset_0px_1px_0px_rgba(204,204,204,0.4)] lg:gap-[26px] lg:p-[20px]">
      <div className="w-full flex flex-col gap-[4px]">
        <div className="w-full h-[21px] flex items-center justify-between">
          <h3
            className="text-[16px] leading-[21px] font-medium text-[var(--heading-primary)]"
            style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
          >
            Pipeline Summary
          </h3>
          <button type="button" className="flex items-center gap-[3.27px] text-[var(--brand-bg-default)]">
            <span
              className="text-[12px] leading-[18px] font-semibold"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              Details
            </span>
            <ArrowUpRight className="h-[12px] w-[12px]" />
          </button>
        </div>
        <p className="text-[12px] leading-[18px] font-normal text-[var(--text-secondary)]">
          {data.totalDeals} deals across {data.totalStages} stages · {data.totalValue} total value
        </p>
      </div>

      <motion.div
        className="flex w-full flex-col gap-3 lg:gap-[15px]"
        variants={pipelineInner.rows}
        initial="hidden"
        animate="visible"
      >
        {data.stages.map((stage, index) => {
          const widthPercent = (stage.value / maxValue) * 100;
          return (
            <PipelineStageRow key={stage.stage} stage={stage} widthPercent={widthPercent} index={index} />
          );
        })}
      </motion.div>
    </div>
  );
}
