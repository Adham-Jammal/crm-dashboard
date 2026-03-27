'use client';

import { useEffect } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useDashboard } from '@/hooks/use-dashboard';
import { FloatingHelpButton } from '@/components/layout/floating-help-button';
import { DASH_EASE, sectionStagger } from '@/lib/dashboard-motion';
import {
  DashboardHeader,
  DateFilterTabs,
  KPICards,
  RevenueForecast,
  PipelineSummary,
  ActivityFeed,
  TasksPanel,
  DashboardSkeleton,
} from '@/components/pages/dashboard';

export default function DashboardPage() {
  const { data, isLoading, error, period, setPeriod, tasks, toggleTask, refetch } = useDashboard();

  useEffect(() => {
    if (error) {
      toast.error('Failed to load data', {
        description: 'There was a problem loading the dashboard.',
        action: {
          label: (
            <span className="inline-flex items-center gap-2">
              <RefreshCw className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
              Retry
            </span>
          ),
          onClick: () => refetch(),
        },
      });
    }
  }, [error, refetch]);

  if (isLoading || !data) {
    return (
      <>
        <div className="p-6 lg:p-8">
          <DashboardSkeleton />
        </div>
        <FloatingHelpButton />
      </>
    );
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
      <div className="p-6 lg:p-8">
        <MotionConfig reducedMotion="user">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: DASH_EASE }}
            >
              <DashboardHeader />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: DASH_EASE, delay: 0.04 }}
            >
              <DateFilterTabs value={period} onChange={setPeriod} />
            </motion.div>

            <KPICards kpis={data.kpis} />

            <motion.div
              className="grid grid-cols-1 gap-6 w-full xl:grid-cols-[minmax(0,1.795fr)_minmax(360px,1fr)] xl:gap-[26px] xl:grid-rows-[auto_auto]"
              variants={sectionStagger.container}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={sectionStagger.item} className="min-w-0 xl:col-start-1 xl:row-start-1">
                <RevenueForecast data={data.revenue} />
              </motion.div>
              <motion.div variants={sectionStagger.item} className="min-w-0 xl:col-start-1 xl:row-start-2">
                <PipelineSummary data={data.pipeline} />
              </motion.div>
              <motion.div variants={sectionStagger.item} className="min-w-0 xl:col-start-2 xl:row-start-1">
                <ActivityFeed data={data.activities} />
              </motion.div>
              <motion.div variants={sectionStagger.item} className="min-w-0 xl:col-start-2 xl:row-start-2">
                <TasksPanel
                  tasks={tasks}
                  completed={completedCount}
                  total={data.tasks.total}
                  onToggleTask={toggleTask}
                />
              </motion.div>
            </motion.div>
          </div>
        </MotionConfig>
      </div>
      <FloatingHelpButton />
    </>
  );
}
