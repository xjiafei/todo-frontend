import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TodoPriority } from '../types/todo';

interface TodoFormProps {
  onSubmit: (data: { title: string; description: string; priority: TodoPriority }) => Promise<void>;
}

const getPriorityLabel = (priority: TodoPriority): string => {
  switch (priority) {
    case TodoPriority.LOW: return '低';
    case TodoPriority.MEDIUM: return '中';
    case TodoPriority.HIGH: return '高';
  }
};

export const TodoForm: React.FC<TodoFormProps> = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(TodoPriority.MEDIUM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('标题不能为空');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onSubmit({ title, description, priority });
      navigate('/');
    } catch (err) {
      setError('创建失败，请重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="todo-form-container" data-testid="todo-form">
      <div className="detail-header">
        <h2>创建待办</h2>
        <button className="btn-secondary" onClick={() => navigate('/')}>
          ✕ 关闭
        </button>
      </div>

      <form onSubmit={handleSubmit} className="todo-form">
        {error && <div className="error-message" data-testid="error-message">{error}</div>}

        <div className="form-group">
          <label>标题 *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入待办标题"
            data-testid="title-input"
          />
        </div>

        <div className="form-group">
          <label>描述</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="输入待办描述（可选）"
            rows={4}
            data-testid="description-input"
          />
        </div>

        <div className="form-group">
          <label>优先级</label>
          <div className="radio-group" data-testid="priority-input">
            {[TodoPriority.LOW, TodoPriority.MEDIUM, TodoPriority.HIGH].map((p) => (
              <label key={p}>
                <input
                  type="radio"
                  name="priority"
                  value={p}
                  checked={priority === p}
                  onChange={() => setPriority(p)}
                />
                {getPriorityLabel(p)}
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => navigate('/')}
          >
            取消
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={submitting}
            data-testid="submit-btn"
          >
            {submitting ? '创建中...' : '创建'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
