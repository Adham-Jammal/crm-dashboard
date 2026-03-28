'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  periodAtom,
  dashboardDataAtom,
  isLoadingAtom,
  errorAtom,
  tasksAtom,
} from '@/store/dashboard';
import { fetchDashboardData, ApiError } from '@/lib/mock-api';
import type { Period, Task } from '@/types/dashboard';

export function useDashboard() {
  const [period, setPeriodAtom] = useAtom(periodAtom);
  const [data, setData] = useAtom(dashboardDataAtom);
  const [isLoading, setIsLoading] = useAtom(isLoadingAtom);
  const [error, setError] = useAtom(errorAtom);
  const [tasks] = useAtom(tasksAtom);
  const setTasks = useSetAtom(tasksAtom);

  const fetchIdRef = useRef(0);
  const dataRef = useRef(data);
  dataRef.current = data;

  const fetchData = useCallback(
    async (currentPeriod: Period, soft = false) => {
      const fetchId = ++fetchIdRef.current;
      if (!soft) {
        setIsLoading(true);
      }
      setError(null);

      try {
        const result = await fetchDashboardData({ period: currentPeriod });
        if (fetchId === fetchIdRef.current) {
          setData(result);
        }
      } catch (err) {
        if (fetchId === fetchIdRef.current) {
          setError(
            err instanceof ApiError ? err.message : 'An unexpected error occurred'
          );
        }
      } finally {
        if (fetchId === fetchIdRef.current) {
          setIsLoading(false);
        }
      }
    },
    [setData, setError, setIsLoading]
  );

  const setPeriod = useCallback(
    (newPeriod: Period) => {
      setPeriodAtom(newPeriod);
    },
    [setPeriodAtom]
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      let toggled: Task | undefined;
      setTasks((current) => {
        const next = current.map((task) => {
          if (task.id === taskId) {
            const t = { ...task, completed: !task.completed };
            toggled = t;
            return t;
          }
          return task;
        });
        return next;
      });
      return toggled;
    },
    [setTasks]
  );

  const refetch = useCallback(() => {
    void fetchData(period, false);
  }, [fetchData, period]);

  useEffect(() => {
    const soft = dataRef.current != null;
    void fetchData(period, soft);
  }, [period, fetchData]);

  return {
    data,
    isLoading,
    error,
    period,
    setPeriod,
    tasks,
    toggleTask,
    refetch,
  };
}

export function usePeriod() {
  return useAtom(periodAtom);
}

export function useDashboardData() {
  return useAtomValue(dashboardDataAtom);
}
