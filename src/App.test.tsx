import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the todoApi
vi.mock('./api/todoApi', () => ({
  default: {
    getAll: vi.fn().mockResolvedValue([]),
    getById: vi.fn().mockResolvedValue(null),
    create: vi.fn().mockResolvedValue({}),
    update: vi.fn().mockResolvedValue({}),
    delete: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('App', () => {
  it('renders Todo System heading', async () => {
    render(<App />);
    expect(await screen.findByText('Todo System')).toBeInTheDocument();
  });

  it('shows create button', async () => {
    render(<App />);
    expect(await screen.findByTestId('create-todo-btn')).toBeInTheDocument();
  });

  it('shows empty state when no todos', async () => {
    render(<App />);
    expect(await screen.findByText('暂无待办事项')).toBeInTheDocument();
  });
});
