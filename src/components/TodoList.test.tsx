import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TodoList from './TodoList';
import type { Todo } from '../types/todo';
import { TodoStatus, TodoPriority } from '../types/todo';

const mockTodos: Todo[] = [
  {
    id: 1,
    title: 'Test Todo 1',
    description: 'Description 1',
    status: TodoStatus.PENDING,
    priority: TodoPriority.HIGH,
    createdAt: '2026-03-05T10:00:00Z',
    updatedAt: '2026-03-05T10:00:00Z',
  },
  {
    id: 2,
    title: 'Test Todo 2',
    description: null,
    status: TodoStatus.COMPLETED,
    priority: TodoPriority.LOW,
    createdAt: '2026-03-04T10:00:00Z',
    updatedAt: '2026-03-04T10:00:00Z',
  },
];

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('TodoList', () => {
  it('shows loading state', () => {
    renderWithRouter(
      <TodoList todos={[]} loading={true} filter={{}} onFilterChange={() => {}} />
    );
    expect(screen.getByText('加载中...')).toBeInTheDocument();
  });

  it('shows empty state when no todos', () => {
    renderWithRouter(
      <TodoList todos={[]} loading={false} filter={{}} onFilterChange={() => {}} />
    );
    expect(screen.getByText('暂无待办事项')).toBeInTheDocument();
  });

  it('renders todo items', () => {
    renderWithRouter(
      <TodoList todos={mockTodos} loading={false} filter={{}} onFilterChange={() => {}} />
    );
    expect(screen.getByText('Test Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Test Todo 2')).toBeInTheDocument();
  });

  it('shows filter dropdowns', () => {
    renderWithRouter(
      <TodoList todos={mockTodos} loading={false} filter={{}} onFilterChange={() => {}} />
    );
    expect(screen.getByTestId('status-filter')).toBeInTheDocument();
    expect(screen.getByTestId('priority-filter')).toBeInTheDocument();
  });
});
