import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Todo } from '../types/todo';
import { TodoStatus, TodoPriority } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
}

const getStatusLabel = (status: TodoStatus): string => {
  switch (status) {
    case TodoStatus.PENDING: return '待处理';
    case TodoStatus.IN_PROGRESS: return '进行中';
    case TodoStatus.COMPLETED: return '已完成';
  }
};

const getPriorityLabel = (priority: TodoPriority): string => {
  switch (priority) {
    case TodoPriority.LOW: return '低';
    case TodoPriority.MEDIUM: return '中';
    case TodoPriority.HIGH: return '高';
  }
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const navigate = useNavigate();

  return (
    <div 
      className={`todo-item priority-${todo.priority.toLowerCase()}`}
      onClick={() => navigate(`/todos/${todo.id}`)}
      data-testid={`todo-item-${todo.id}`}
    >
      <div className="todo-item-header">
        <span className={`priority-badge priority-${todo.priority.toLowerCase()}`}>
          [{getPriorityLabel(todo.priority)}]
        </span>
        <span className="todo-title">{todo.title}</span>
      </div>
      <div className="todo-item-footer">
        <span className={`status-badge status-${todo.status.toLowerCase()}`}>
          {getStatusLabel(todo.status)}
        </span>
        <span className="todo-date">{formatDate(todo.createdAt)}</span>
      </div>
    </div>
  );
};

export default TodoItem;
