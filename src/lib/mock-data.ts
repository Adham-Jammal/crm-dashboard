import type { DashboardData } from '@/types/dashboard';

export const mockDashboardData: DashboardData = {
  kpis: [
    {
      label: 'Total Leads',
      value: '248',
      trend: 12.4,
      trendDirection: 'up',
      sparklineData: [30, 40, 35, 50, 49, 60, 70, 91, 85, 90, 100, 110],
    },
    {
      label: 'Revenue YTD',
      value: 'AED 1.42M',
      trend: 24.6,
      trendDirection: 'up',
      sparklineData: [20, 25, 30, 35, 45, 50, 55, 65, 70, 80, 90, 100],
    },
    {
      label: 'Active Deals',
      value: '43',
      trend: 8.2,
      trendDirection: 'up',
      sparklineData: [15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 43],
    },
    {
      label: 'Completed Tasks',
      value: '156',
      trend: 24.6,
      trendDirection: 'up',
      sparklineData: [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 156],
    },
  ],
  revenue: {
    total: 'AED 1,621,000',
    trend: 18.4,
    data: [
      { month: 'Jan', thisYear: 60000, lastYear: 45000 },
      { month: 'Feb', thisYear: 75000, lastYear: 55000 },
      { month: 'Mar', thisYear: 90000, lastYear: 65000 },
      { month: 'Apr', thisYear: 105000, lastYear: 80000 },
      { month: 'May', thisYear: 120000, lastYear: 90000 },
      { month: 'Jun', thisYear: 140000, lastYear: 100000 },
      { month: 'Jul', thisYear: 155000, lastYear: 115000 },
      { month: 'Aug', thisYear: 170000, lastYear: 125000 },
      { month: 'Sep', thisYear: 185000, lastYear: 135000 },
      { month: 'Oct', thisYear: 200000, lastYear: 150000 },
      { month: 'Nov', thisYear: 220000, lastYear: 170000 },
      { month: 'Dec', thisYear: 240000, lastYear: 185000 },
    ],
  },
  pipeline: {
    totalDeals: 113,
    totalStages: 6,
    totalValue: 'AED 2.79M',
    stages: [
      { stage: 'New Lead', count: 42, value: 840000, currency: 'AED' },
      { stage: 'Contacted', count: 28, value: 560000, currency: 'AED' },
      { stage: 'Qualified', count: 18, value: 450000, currency: 'AED' },
      { stage: 'Proposal', count: 12, value: 400000, currency: 'AED' },
      { stage: 'Negotiation', count: 8, value: 340000, currency: 'AED' },
      { stage: 'Closed Won', count: 5, value: 200000, currency: 'AED' },
    ],
  },
  activities: {
    groups: [
      {
        label: 'JUST NOW',
        entries: [
          {
            id: '1',
            message: 'You were assigned a new lead: Ahmed Al-Rashid',
            highlights: [{ text: 'Ahmed Al-Rashid', type: 'person' }],
            timestamp: new Date().toISOString(),
            relativeTime: '10 min ago',
            icon: 'lead',
          },
          {
            id: '2',
            message: 'System transferred deal to Negotiation stage',
            highlights: [{ text: 'Negotiation stage', type: 'stage' }],
            timestamp: new Date().toISOString(),
            relativeTime: '32 min ago',
            icon: 'deal',
          },
        ],
      },
      {
        label: 'EARLIER TODAY',
        entries: [
          {
            id: '3',
            message: 'Nadia K. logged a call with James Chen',
            highlights: [{ text: 'James Chen', type: 'person' }],
            timestamp: new Date().toISOString(),
            relativeTime: '1h ago',
            icon: 'call',
          },
        ],
      },
    ],
  },
  tasks: {
    completed: 0,
    total: 5,
    items: [
      {
        id: '1',
        title: 'Update deal #1024 documents',
        dueLabel: 'Due · 4:30 PM',
        isOverdue: false,
        type: 'task',
        priority: 'low',
        completed: false,
      },
      {
        id: '2',
        title: 'Send proposal to Sarah Mitchell',
        dueLabel: 'Due · 11:00 AM',
        isOverdue: false,
        type: 'email',
        priority: 'high',
        completed: false,
      },
      {
        id: '3',
        title: 'Schedule viewing – Palm Jumeirah',
        dueLabel: 'Due · 2:00 PM',
        isOverdue: false,
        type: 'meeting',
        priority: 'med',
        completed: false,
      },
      {
        id: '4',
        title: 'Weekly team sync',
        dueLabel: 'Upcoming · 5:00 PM',
        isOverdue: false,
        type: 'meeting',
        priority: 'med',
        completed: false,
      },
      {
        id: '5',
        title: 'Follow up with Ahmed Al-Rashid',
        dueLabel: 'Overdue · 2h ago',
        isOverdue: true,
        type: 'call',
        priority: 'high',
        completed: false,
      },
    ],
  },
};

export function generateVariationData(period: string): DashboardData {
  const multiplier = {
    today: 1,
    this_week: 1.15,
    this_month: 1.35,
    this_quarter: 1.8,
    this_year: 2.5,
    custom: 1.2,
  }[period] || 1;

  const trendVariation = (Math.random() - 0.5) * 10;

  return {
    ...mockDashboardData,
    kpis: mockDashboardData.kpis.map((kpi) => ({
      ...kpi,
      value: kpi.label === 'Revenue YTD'
        ? `AED ${(1.42 * multiplier).toFixed(2)}M`
        : kpi.label === 'Total Leads'
          ? String(Math.round(248 * multiplier))
          : kpi.label === 'Active Deals'
            ? String(Math.round(43 * multiplier))
            : String(Math.round(156 * multiplier)),
      trend: Math.round((kpi.trend + trendVariation) * 10) / 10,
    })),
    revenue: {
      ...mockDashboardData.revenue,
      total: `AED ${(1621000 * multiplier).toLocaleString()}`,
      trend: Math.round((18.4 + trendVariation) * 10) / 10,
      data: mockDashboardData.revenue.data.map((d) => ({
        ...d,
        thisYear: Math.round(d.thisYear * multiplier),
        lastYear: Math.round(d.lastYear * multiplier * 0.85),
      })),
    },
    pipeline: {
      ...mockDashboardData.pipeline,
      totalDeals: Math.round(113 * multiplier),
      totalValue: `AED ${(2.79 * multiplier).toFixed(2)}M`,
      stages: mockDashboardData.pipeline.stages.map((s) => ({
        ...s,
        count: Math.round(s.count * multiplier),
        value: Math.round(s.value * multiplier),
      })),
    },
  };
}
