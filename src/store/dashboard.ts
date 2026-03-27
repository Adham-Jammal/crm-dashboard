import { atom, type Atom } from 'jotai';
import { fetchDashboardData } from '@/lib/mock-api';
import type { DashboardData, Period, Task } from '@/types/dashboard';

type LoadableState<T> =
  | { state: 'loading' }
  | { state: 'hasData'; data: T }
  | { state: 'hasError'; error: unknown };

function createLoadableAtom<T>(anAtom: Atom<Promise<T>>): Atom<LoadableState<T>> {
  const derived = atom((get) => {
    try {
      const data = get(anAtom) as T;
      return { state: 'hasData' as const, data };
    } catch (e) {
      if (e instanceof Promise) return { state: 'loading' as const };
      return { state: 'hasError' as const, error: e };
    }
  });
  return derived as unknown as Atom<LoadableState<T>>;
}

export const periodAtom = atom<Period>('today');

export const refreshCounterAtom = atom(0);

export const dashboardQueryAtom = atom(async (get) => {
  const period = get(periodAtom);
  get(refreshCounterAtom);
  return fetchDashboardData({ period });
});

export const dashboardLoadableAtom = createLoadableAtom(dashboardQueryAtom);

export const dashboardDataAtom = atom<DashboardData | null>(null);

export const isLoadingAtom = atom<boolean>(true);

export const errorAtom = atom<string | null>(null);

export const tasksAtom = atom(
  (get) => get(dashboardDataAtom)?.tasks?.items ?? [],
  (get, set, updater: Task[] | ((current: Task[]) => Task[])) => {
    const data = get(dashboardDataAtom);
    if (data?.tasks) {
      const current = data.tasks.items ?? [];
      const next = typeof updater === 'function' ? updater(current) : updater;
      set(dashboardDataAtom, {
        ...data,
        tasks: {
          ...data.tasks,
          completed: next.filter((t) => t.completed).length,
          items: next,
        },
      });
    }
  }
);

export const completedTasksCountAtom = atom((get) => {
  const data = get(dashboardDataAtom);
  return data?.tasks?.completed ?? 0;
});

export const totalTasksCountAtom = atom((get) => {
  const data = get(dashboardDataAtom);
  return data?.tasks?.total ?? 0;
});
