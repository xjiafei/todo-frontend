import React from 'react';
import type { Todo, TodoFilter } from '../types/todo';
import TodoItem from './TodoItem';
import FilterBar from './FilterBar';
import { useNavigate } from 'react-router-dom';

interface TodoListProps {
  todos: Todo[];
  loading: boolean;
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  loading,
  filter,
  onFilterChange,
}) => {
  const navigate = useNavigate();

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="todo-list-container">
      <div className="header">
        <h1>Todo System</h1>
        <button 
          className="btn-primary"
          onClick={() => navigate('/todos/new')}
          data-testid="create-todo-btn"
        >
          新建待办
        </button>
      </div>

      <FilterBar
        statusFilter={filter.status}
        priorityFilter={filter.priority}
        onStatusChange={(status) => onFilterChange({ ...filter, status })}
        onPriorityChange={(priority) => onFilterChange({ ...filter, priority })}
      />

      <div className="todo-list" data-testid="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">暂无待办事项</div>
        ) : (
          todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  );
};

export default TodoList;
