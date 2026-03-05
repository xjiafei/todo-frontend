import React from 'react';
import { TodoStatus, TodoPriority } from '../types/todo';

interface FilterBarProps {
  statusFilter: TodoStatus | undefined;
  priorityFilter: TodoPriority | undefined;
  onStatusChange: (status: TodoStatus | undefined) => void;
  onPriorityChange: (priority: TodoPriority | undefined) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
}) => {
  return (
    <div className="filter-bar">
      <select
        value={statusFilter || ''}
        onChange={(e) => onStatusChange(e.target.value as TodoStatus || undefined)}
        data-testid="status-filter"
      >
        <option value="">全部状态</option>
        <option value={TodoStatus.PENDING}>待处理</option>
        <option value={TodoStatus.IN_PROGRESS}>进行中</option>
        <option value={TodoStatus.COMPLETED}>已完成</option>
      </select>

      <select
        value={priorityFilter || ''}
        onChange={(e) => onPriorityChange(e.target.value as TodoPriority || undefined)}
        data-testid="priority-filter"
      >
        <option value="">全部优先级</option>
        <option value={TodoPriority.LOW}>低</option>
        <option value={TodoPriority.MEDIUM}>中</option>
        <option value={TodoPriority.HIGH}>高</option>
      </select>
    </div>
  );
};

export default FilterBar;
