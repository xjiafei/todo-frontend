import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TodoForm from './TodoForm';

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('TodoForm', () => {
  it('renders form fields', () => {
    const mockSubmit = vi.fn().mockResolvedValue(undefined);
    renderWithRouter(<TodoForm onSubmit={mockSubmit} />);
    
    expect(screen.getByTestId('title-input')).toBeInTheDocument();
    expect(screen.getByTestId('description-input')).toBeInTheDocument();
    expect(screen.getByTestId('priority-input')).toBeInTheDocument();
  });

  it('shows error when title is empty', async () => {
    const mockSubmit = vi.fn().mockResolvedValue(undefined);
    renderWithRouter(<TodoForm onSubmit={mockSubmit} />);
    
    const submitBtn = screen.getByTestId('submit-btn');
    fireEvent.click(submitBtn);
    
    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
      expect(screen.getByText('标题不能为空')).toBeInTheDocument();
    });
  });

  it('calls onSubmit with form data', async () => {
    const mockSubmit = vi.fn().mockResolvedValue(undefined);
    renderWithRouter(<TodoForm onSubmit={mockSubmit} />);
    
    const titleInput = screen.getByTestId('title-input');
    fireEvent.change(titleInput, { target: { value: 'New Todo' } });
    
    const submitBtn = screen.getByTestId('submit-btn');
    fireEvent.click(submitBtn);
    
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'New Todo' })
      );
    });
  });
});
