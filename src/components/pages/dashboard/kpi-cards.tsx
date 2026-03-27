'use client';

import { motion } from 'framer-motion';
import { kpiStagger } from '@/lib/dashboard-motion';
import { KPICard } from './kpi-card';
import type { DashboardKPI } from '@/types/dashboard';

interface KPICardsProps {
  kpis: DashboardKPI[];
}

export function KPICards({ kpis }: KPICardsProps) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      variants={kpiStagger.container}
      initial="hidden"
      animate="visible"
    >
      {kpis.map((kpi, index) => (
        <motion.div key={kpi.label} variants={kpiStagger.item}>
          <KPICard kpi={kpi} index={index} />
        </motion.div>
      ))}
    </motion.div>
  );
}
