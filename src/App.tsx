import { useState, useEffect } from "react";
import TodoItem from "./components/TodoItem";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  dueDate?: string;
  priority?: "high" | "medium" | "low";
}
function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});
const [editingId, setEditingId] = useState<number | null>(null);
const [editText, setEditText] = useState("");
const [filter, setFilter] = useState("all");
const [dueDate, setDueDate] = useState("");
const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");
const [search, setSearch] = useState("");

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  const addTodo = () => {
  if (!task.trim()) return;

  setTodos([
  ...todos,
  {
    id: Date.now(),
    text: task,
    completed: false,
    dueDate: dueDate,
    priority: priority,
  },
]);
  setTask("");
  setDueDate("");
  setPriority("medium");
};
const deleteTodo = (id: number) => {
  setTodos(todos.filter((todo) => todo.id !== id));
};
const toggleTodo = (id: number) => {
  setTodos(
    todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
};

const startEdit = (todo: Todo) => {
  setEditingId(todo.id);
  setEditText(todo.text);
};

const saveEdit = (id: number) => {
  if (!editText.trim()) return;

  setTodos(
    todos.map((todo) =>
      todo.id === id
        ? { ...todo, text: editText }
        : todo
    )
  );

  setEditingId(null);
  setEditText("");
};
const clearAllTodos = () => {
  setTodos([]);
};

const activeTodos = todos.filter((todo) => !todo.completed).length;
const completedTodos = todos.filter((todo) => todo.completed).length;

const progress =
  todos.length === 0
    ? 0
    : Math.round((completedTodos / todos.length) * 100);
const filteredTodos = todos.filter((todo) => {
  const matchesSearch = todo.text
    .toLowerCase()
    .includes(search.toLowerCase());

  if (filter === "active") return !todo.completed && matchesSearch;
  if (filter === "completed") return todo.completed && matchesSearch;

  return matchesSearch;
});
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-2xl border border-white">
        <header className="text-center mb-6 border-b pb-4">
          <h1 className="text-5xl font-extrabold text-indigo-700">
            Todo Manager
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Plan your work. Track your progress.
          </p>
        </header>

        <p className="text-center text-gray-600 mb-4">
          {activeTodos} task{activeTodos !== 1 ? "s" : ""} remaining
        </p>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="w-full bg-purple-100 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-indigo-600 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
            <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "high" | "medium" | "low")
            }
            className="border rounded px-3 py-2"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <button
            onClick={addTodo}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
          >
            Add
          </button>
        </div>
        <h2 className="text-lg font-bold text-violet-700 text-center mt-6 mb-3 border-b pb-2">
          Task List
        </h2>
        <div className="flex justify-center gap-2 mt-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded text-white ${
              filter === "all" ? "bg-blue-700" : "bg-blue-300"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded text-white ${
              filter === "active" ? "bg-green-700" : "bg-green-300"
            }`}
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded text-white ${
              filter === "completed" ? "bg-purple-700" : "bg-purple-300"
            }`}
          >
            Completed
          </button>
        </div>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <ul className="max-h-56 overflow-y-auto mt-4">
          {filteredTodos.length === 0 ? (
            <p className="text-center text-gray-500">
              No tasks available
            </p>
          ) : (
            filteredTodos.map((todo) => (

            <TodoItem
              key={todo.id}
              todo={todo}
              editingId={editingId}
              editText={editText}
              setEditText={setEditText}
              toggleTodo={toggleTodo}
              startEdit={startEdit}
              saveEdit={saveEdit}
              deleteTodo={deleteTodo}
            />
            ))
          )}
        </ul>

          <div className="flex justify-center mt-2">
          <button
            onClick={clearAllTodos}
            className="mt-4 w-40 bg-gray-800 text-white py-2 rounded"
          >
            Clear All
          </button>
          </div>
          <footer className="mt-4 border-t pt-3 text-center text-sm text-gray-700">
            <p>Task Management Application</p>
            <p>React • TypeScript • Tailwind CSS</p>
          </footer>
      </div>
    </div>
  );
}

export default App;