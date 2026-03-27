export type Period = 'today' | 'this_week' | 'this_month' | 'this_quarter' | 'this_year' | 'custom';

export interface DashboardKPI {
  label: string;
  value: string;
  trend: number;
  trendDirection: 'up' | 'down';
  sparklineData: number[];
}

export interface RevenueDataPoint {
  month: string;
  thisYear: number;
  lastYear: number;
}

export interface PipelineStage {
  stage: string;
  count: number;
  value: number;
  currency: string;
}

export interface ActivityHighlight {
  text: string;
  type: 'person' | 'stage' | 'deal';
}

export interface ActivityEntry {
  id: string;
  message: string;
  highlights: ActivityHighlight[];
  timestamp: string;
  relativeTime: string;
  icon: 'lead' | 'deal' | 'call' | 'email' | 'note' | 'task' | 'commission';
}

export interface ActivityGroup {
  label: string;
  entries: ActivityEntry[];
}

export interface Task {
  id: string;
  title: string;
  dueLabel: string;
  isOverdue: boolean;
  type: 'task' | 'email' | 'meeting' | 'call';
  priority: 'low' | 'med' | 'high';
  completed: boolean;
}

export interface RevenueData {
  total: string;
  trend: number;
  data: RevenueDataPoint[];
}

export interface PipelineData {
  totalDeals: number;
  totalStages: number;
  totalValue: string;
  stages: PipelineStage[];
}

export interface ActivitiesData {
  groups: ActivityGroup[];
}

export interface TasksData {
  completed: number;
  total: number;
  items: Task[];
}

export interface DashboardData {
  kpis: DashboardKPI[];
  revenue: RevenueData;
  pipeline: PipelineData;
  activities: ActivitiesData;
  tasks: TasksData;
}
