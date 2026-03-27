'use client';

import { Plus, RotateCcw } from 'lucide-react';
import { TaskItem } from './task-item';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import type { Task } from '@/types/dashboard';

interface TasksPanelProps {
  tasks: Task[];
  completed: number;
  total: number;
  onToggleTask: (taskId: string) => Task | undefined;
}

export function TasksPanel({ tasks, completed, total, onToggleTask }: TasksPanelProps) {
  const progressPercent = total > 0 ? (completed / total) * 100 : 0;

  const handleToggle = (taskId: string) => {
    const task = onToggleTask(taskId);
    if (task && task.completed) {
      toast.success('Task completed', {
        action: {
          label: (
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
              Undo
            </span>
          ),
          onClick: () => onToggleTask(taskId),
        },
      });
    }
  };

  return (
    <div className="w-full h-auto xl:h-[677.82px] bg-[var(--bg-default)] border-[0.769231px] border-[var(--card-border)] rounded-[14px] overflow-hidden flex flex-col">
      <div className="h-[85px] shrink-0 px-[19.988px] pt-[15.9976px] pb-[0.769231px] border-b-[0.769231px] border-[var(--card-divider)]">
        <div className="flex flex-col gap-[8px]">
          <div className="h-[29.99px] flex items-center justify-between">
            <h3
              className="text-[16px] leading-[21px] font-bold text-[var(--heading-primary)]"
              style={{ fontFamily: 'var(--font-figtree), Inter, sans-serif' }}
            >
              Tasks & Reminders
            </h3>

            <Button
              variant="ghost"
              className="h-[29.99px] w-[93.21px] rounded-[10px] flex items-center justify-center gap-[3px] px-0 border-0"
            >
              <Plus className="h-[13.99px] w-[13.99px] text-[var(--brand-bg-default)]" />
              <span className="text-[12px] leading-[18px] font-semibold text-[var(--brand-bg-default)]">
                Quick add
              </span>
            </Button>
          </div>

          <div className="flex items-center gap-[7.99px] h-[15px]">
            <div className="flex-1 h-[6px] rounded-full bg-[var(--card-divider)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--color-green-700)]"
                style={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
              />
            </div>
            <span className="text-[10px] leading-[15px] font-semibold text-[var(--text-tertiary)]">
              {completed}/{total} done
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 xl:h-[591px] overflow-y-auto">
        <div className="w-full">
          {tasks.map((task, index) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              hasBorder={index !== tasks.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
