import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import TodoList from './components/TodoList';
import TodoDetail from './components/TodoDetail';
import TodoForm from './components/TodoForm';
import todoApi from './api/todoApi';
import type { Todo, TodoFilter, CreateTodoRequest, UpdateTodoRequest } from './types/todo';
import { TodoPriority } from './types/todo';
import './styles/App.css';

const TodoListPage: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<TodoFilter>({});

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await todoApi.getAll(filter);
      setTodos(data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <TodoList
      todos={todos}
      loading={loading}
      filter={filter}
      onFilterChange={setFilter}
    />
  );
};

const TodoDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      todoApi.getById(Number(id))
        .then(setTodo)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleUpdate = async (todoId: number, data: Partial<Todo>) => {
    const updated = await todoApi.update(todoId, data as UpdateTodoRequest);
    setTodo(updated);
  };

  const handleDelete = async (todoId: number) => {
    await todoApi.delete(todoId);
    navigate('/');
  };

  return (
    <TodoDetail
      todo={todo}
      loading={loading}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
    />
  );
};

const CreateTodoPage: React.FC = () => {
  const handleSubmit = async (data: { title: string; description: string; priority: TodoPriority }) => {
    const request: CreateTodoRequest = {
      title: data.title,
      description: data.description || undefined,
      priority: data.priority,
    };
    await todoApi.create(request);
  };

  return <TodoForm onSubmit={handleSubmit} />;
};

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<TodoListPage />} />
          <Route path="/todos/new" element={<CreateTodoPage />} />
          <Route path="/todos/:id" element={<TodoDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
