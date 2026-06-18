interface Todo {
  id: number;
  text: string;
  completed: boolean;
  dueDate?: string;
  priority?: "high" | "medium" | "low";
}

interface TodoItemProps {
  todo: Todo;
  editingId: number | null;
  editText: string;
  setEditText: (value: string) => void;
  toggleTodo: (id: number) => void;
  startEdit: (todo: Todo) => void;
  saveEdit: (id: number) => void;
  deleteTodo: (id: number) => void;
}

function TodoItem({
  todo,
  editingId,
  editText,
  setEditText,
  toggleTodo,
  startEdit,
  saveEdit,
  deleteTodo,
}: TodoItemProps) {
  return (
    <li className="bg-white border border-gray-200 p-4 rounded-xl mb-3 flex justify-between items-center shadow-sm hover:shadow-lg transition">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        {editingId === todo.id ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="border rounded px-2 py-1"
          />
        ) : (
          <div>
            <span
            className={`break-all ${
                todo.completed ? "line-through text-gray-400" : ""
            }`}
            >
            {todo.text}
            </span>

            {todo.dueDate && (
              <p className="text-xs text-gray-600">Due: {todo.dueDate}</p>
            )}

            {todo.priority && (
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                    todo.priority === "high"
                    ? "bg-red-100 text-red-700"
                    : todo.priority === "medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
                >
                {todo.priority}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-2 items-center">
        {editingId === todo.id ? (
          <button
            onClick={() => saveEdit(todo.id)}
            className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => startEdit(todo)}
            className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-yellow-600 transition"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-gray-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-black transition"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;