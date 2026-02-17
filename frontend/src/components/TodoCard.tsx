import type { Todo, TodoStatus } from "../api/client";

const statusColors: Record<TodoStatus, string> = {
  todo: "bg-slate-200 text-slate-800",
  in_progress: "bg-amber-200 text-amber-900",
  done: "bg-green-200 text-green-800",
};

const statusLabels: Record<TodoStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

interface TodoCardProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onStartEdit: (todo: Todo) => void;
}

export function TodoCard({ todo, onUpdate, onDelete, onStartEdit }: TodoCardProps) {
  const statusClass = statusColors[todo.status];

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate(todo.id, { status: e.target.value as TodoStatus });
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 text-lg">{todo.title}</h3>
          {todo.description && (
            <p className="mt-1 text-slate-600 text-sm leading-relaxed">
              {todo.description}
            </p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass}`}
            >
              {statusLabels[todo.status]}
            </span>
            <select
              value={todo.status}
              onChange={handleStatusChange}
              className="text-xs border border-slate-300 rounded px-2 py-1 bg-white cursor-pointer"
            >
              <option value="todo">To do</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => onStartEdit(todo)}
            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
