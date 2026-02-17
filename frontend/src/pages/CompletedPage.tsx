import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, type Todo } from "../api/client";
import { TodoCard } from "../components/TodoCard";

export function CompletedPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCompleted().finally(() => setLoading(false));
  }, []);

  const fetchCompleted = () =>
    api
      .getTodos()
      .then((data) => setTodos(data.filter((t) => t.status === "done")))
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Failed to load todos")
      );

  const handleUpdate = async (id: string, updates: Partial<Todo>) => {
    try {
      await api.updateTodo(id, updates);
      await fetchCompleted();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update todo");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete todo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <header className="mb-10">
          <nav className="mb-4 flex gap-4 text-sm">
            <Link
              to="/"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              All Todos
            </Link>
            <Link
              to="/completed"
              className="font-medium text-slate-800 border-b-2 border-slate-800 pb-1"
            >
              Completed
            </Link>
          </nav>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Completed
          </h1>
          <p className="mt-2 text-slate-600">
            Tasks you&apos;ve finished — nice work
          </p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-slate-500">Loading...</p>
        ) : todos.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-12 text-center">
            <p className="text-slate-500">No completed todos yet.</p>
            <Link
              to="/"
              className="mt-4 inline-block text-slate-600 hover:text-slate-900 font-medium"
            >
              Start checking things off →
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {todos.map((todo) => (
              <li key={todo.id}>
                <TodoCard
                  todo={todo}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  onStartEdit={() => {}}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
