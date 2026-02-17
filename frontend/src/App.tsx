import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { api, type Todo, type CreateTodoInput } from "./api/client";
import { TodoCard } from "./components/TodoCard";
import { CompletedPage } from "./pages/CompletedPage";

function TodoListPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<CreateTodoInput["status"]>("todo");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchTodos = async () => {
    try {
      setError(null);
      const data = await api.getTodos();
      setTodos(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      if (editingTodo) {
        await api.updateTodo(editingTodo.id, {
          title: title.trim(),
          description: description.trim() || null,
          status,
        });
        setEditingTodo(null);
      } else {
        await api.createTodo({
          title: title.trim(),
          description: description.trim() || null,
          status,
        });
      }
      setTitle("");
      setDescription("");
      setStatus("todo");
      await fetchTodos();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save todo");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id: string, updates: Partial<Todo>) => {
    try {
      await api.updateTodo(id, updates);
      await fetchTodos();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update todo");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteTodo(id);
      await fetchTodos();
      if (editingTodo?.id === id) {
        setEditingTodo(null);
        setTitle("");
        setDescription("");
        setStatus("todo");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete todo");
    }
  };

  const handleStartEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setTitle(todo.title);
    setDescription(todo.description ?? "");
    setStatus(todo.status);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
    setTitle("");
    setDescription("");
    setStatus("todo");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <header className="mb-10">
          <nav className="mb-4 flex gap-4 text-sm">
            <Link
              to="/"
              className="font-medium text-slate-800 border-b-2 border-slate-800 pb-1"
            >
              All Todos
            </Link>
            <Link
              to="/completed"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Completed
            </Link>
          </nav>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Todo App
          </h1>
          <p className="mt-2 text-slate-600">
            Track your tasks with status and descriptions
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mb-8 bg-white rounded-xl shadow-md border border-slate-200 p-6"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            {editingTodo ? "Edit Todo" : "Add New Todo"}
          </h2>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-shadow"
                required
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Description (optional)
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add more details..."
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-shadow resize-none"
              />
            </div>
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as CreateTodoInput["status"])
                }
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none bg-white"
              >
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={submitting || !title.trim()}
              className="px-5 py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? "Saving..." : editingTodo ? "Update" : "Add Todo"}
            </button>
            {editingTodo && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-5 py-2.5 text-slate-600 font-medium rounded-lg hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Your Todos
          </h2>
          {loading ? (
            <p className="text-slate-500">Loading...</p>
          ) : todos.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md border border-slate-200 p-12 text-center">
              <p className="text-slate-500">No todos yet. Add one above!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {todos.map((todo) => (
                <li key={todo.id}>
                  <TodoCard
                    todo={todo}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                    onStartEdit={handleStartEdit}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoListPage />} />
        <Route path="/completed" element={<CompletedPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
