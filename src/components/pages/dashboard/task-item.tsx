'use client';

import { AlertTriangle, Calendar, Check, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import type { Task } from '@/types/dashboard';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => void;
  hasBorder?: boolean;
}

const typeBadgeStyles = {
  task: 'bg-[var(--card-bg-section)] text-[var(--text-secondary)]',
  email: 'bg-[#EAEFFF] text-[#324995]',
  meeting: 'bg-[#FEF1E6] text-[#9F5E36]',
  call: 'bg-[var(--positive-bg)] text-[var(--positive-text)]',
};

const priorityBadgeStyles = {
  low: 'bg-[var(--positive-bg)] text-[var(--positive-text)]',
  med: 'bg-[#FEF1E6] text-[#9F5E36]',
  high: 'bg-[#FFF1F0] text-[#A7361E]',
};

const priorityLabels = {
  low: 'Low',
  med: 'Med',
  high: 'High',
};

const typeLabels = {
  task: 'Task',
  email: 'Email',
  meeting: 'Meeting',
  call: 'Call',
};

export function TaskItem({ task, onToggle, hasBorder = true }: TaskItemProps) {
  const MetaIcon = task.isOverdue ? AlertTriangle : task.dueLabel.toLowerCase().includes('upcoming') ? Calendar : Clock;

  return (
    <div
      className={cn(
        'h-[65.94px] px-[19.988px] pt-[11.9952px] flex items-start gap-[12px]',
        hasBorder && 'border-b-[0.769231px] border-[var(--card-divider)]',
        task.completed && 'opacity-70'
      )}
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        className={cn(
          'mt-[1px] h-[17.99px] w-[17.99px] rounded-full border-[1.4994px] flex items-center justify-center shrink-0',
          task.completed ? 'border-[var(--text-secondary)] bg-[#EAF4FF]' : 'border-[#B4B9C9] bg-transparent'
        )}
      >
        {task.completed ? <Check className="h-[10px] w-[10px] text-[var(--brand-bg-default)]" /> : null}
      </button>

      <div className="flex-1 min-w-0 pt-[1.9952px]">
        <p
          className={cn(
            'text-[13px] leading-[18px] font-medium',
            task.completed
              ? 'text-[var(--text-secondary)] line-through'
              : 'text-[var(--heading-primary)]'
          )}
        >
          {task.title}
        </p>
        <div className="mt-[3.99px] flex items-center gap-[4px]">
          <div className={cn('flex items-center gap-[4px]', task.isOverdue ? 'text-[#A7361E]' : 'text-[var(--text-secondary)]')}>
            <MetaIcon className="h-[12px] w-[12px]" />
            <span className={cn('text-[11px] leading-[16px]', task.isOverdue ? 'font-semibold' : 'font-normal')}>
              {task.dueLabel}
            </span>
          </div>
          <Badge variant="secondary" className={cn('h-[17px] rounded-full px-[4px] inline-flex items-center justify-center text-[10px] leading-[15px] font-semibold border-0', typeBadgeStyles[task.type])}>
            {typeLabels[task.type]}
          </Badge>
        </div>
      </div>

      <div className="h-[21.97px] flex items-center">
        <Badge variant="secondary" className={cn('h-[17px] rounded-full px-[5px] inline-flex items-center justify-center text-[10px] leading-[15px] font-semibold border-0', priorityBadgeStyles[task.priority])}>
          {priorityLabels[task.priority]}
        </Badge>
      </div>
    </div>
  );
}
