import type { DashboardData, Period } from '@/types/dashboard';
import { mockDashboardData, generateVariationData } from './mock-data';

const SIMULATED_FAILURE_RATE = 0.05;

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function fetchDashboardData(params: {
  period: Period;
}): Promise<DashboardData> {
  const delay = 300 + Math.random() * 500;
  await new Promise((resolve) => setTimeout(resolve, delay));

  if (Math.random() < SIMULATED_FAILURE_RATE) {
    throw new ApiError('Failed to load data');
  }

  if (params.period === 'today') {
    return mockDashboardData;
  }

  return generateVariationData(params.period);
}
