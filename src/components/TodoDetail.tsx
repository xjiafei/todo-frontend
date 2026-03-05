import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Todo } from '../types/todo';
import { TodoStatus, TodoPriority } from '../types/todo';

interface TodoDetailProps {
  todo: Todo | null;
  loading: boolean;
  onUpdate: (id: number, data: Partial<Todo>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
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
  return new Date(dateString).toLocaleString('zh-CN');
};

export const TodoDetail: React.FC<TodoDetailProps> = ({
  todo,
  loading,
  onUpdate,
  onDelete,
}) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    status: TodoStatus.PENDING,
    priority: TodoPriority.MEDIUM,
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (!todo) {
    return <div className="error">待办事项不存在</div>;
  }

  const handleEdit = () => {
    setEditForm({
      title: todo.title,
      description: todo.description || '',
      status: todo.status,
      priority: todo.priority,
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!id) return;
    await onUpdate(Number(id), editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!id) return;
    await onDelete(Number(id));
    navigate('/');
  };

  if (isEditing) {
    return (
      <div className="todo-detail" data-testid="todo-detail-edit">
        <div className="detail-header">
          <button className="btn-secondary" onClick={handleCancel}>取消</button>
          <button className="btn-primary" onClick={handleSave}>保存</button>
        </div>
        <div className="detail-content">
          <div className="form-group">
            <label>标题 *</label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              data-testid="edit-title"
            />
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              data-testid="edit-description"
            />
          </div>
          <div className="form-group">
            <label>优先级</label>
            <div className="radio-group" data-testid="edit-priority">
              {[TodoPriority.LOW, TodoPriority.MEDIUM, TodoPriority.HIGH].map((p) => (
                <label key={p}>
                  <input
                    type="radio"
                    name="priority"
                    value={p}
                    checked={editForm.priority === p}
                    onChange={() => setEditForm({ ...editForm, priority: p })}
                  />
                  {getPriorityLabel(p)}
                </label>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label>状态</label>
            <div className="radio-group" data-testid="edit-status">
              {[TodoStatus.PENDING, TodoStatus.IN_PROGRESS, TodoStatus.COMPLETED].map((s) => (
                <label key={s}>
                  <input
                    type="radio"
                    name="status"
                    value={s}
                    checked={editForm.status === s}
                    onChange={() => setEditForm({ ...editForm, status: s })}
                  />
                  {getStatusLabel(s)}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-detail" data-testid="todo-detail">
      <div className="detail-header">
        <button className="btn-secondary" onClick={() => navigate('/')}>
          ← 返回
        </button>
        <div>
          <button className="btn-secondary" onClick={handleEdit} data-testid="edit-btn">
            编辑
          </button>
          <button 
            className="btn-danger" 
            onClick={() => setShowDeleteConfirm(true)}
            data-testid="delete-btn"
          >
            删除
          </button>
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-row">
          <span className="detail-label">标题：</span>
          <span className="detail-value">{todo.title}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">状态：</span>
          <span className={`status-badge status-${todo.status.toLowerCase()}`}>
            {getStatusLabel(todo.status)}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">优先级：</span>
          <span className={`priority-badge priority-${todo.priority.toLowerCase()}`}>
            {getPriorityLabel(todo.priority)}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">创建时间：</span>
          <span className="detail-value">{formatDate(todo.createdAt)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">更新时间：</span>
          <span className="detail-value">{formatDate(todo.updatedAt)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">描述：</span>
          <span className="detail-value">
            {todo.description || '暂无描述'}
          </span>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay" data-testid="delete-confirm">
          <div className="modal">
            <p>确定删除该待办吗？</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(false)}>
                取消
              </button>
              <button className="btn-danger" onClick={handleDelete}>
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoDetail;
