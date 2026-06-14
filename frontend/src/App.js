import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const fetchTodos = async () => {
    const response = await fetch("http://localhost:5000/todos");
    const data = await response.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!task.trim()) return;

    await fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task }),
    });

    setTask("");
    fetchTodos();
  };
  const deleteTodo = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmDelete) return;

  await fetch(
    `http://localhost:5000/todos/${id}`,
    {
      method: "DELETE",
    }
  );

  fetchTodos();
};
  const toggleTodo = async (todo) => {
    await fetch(`http://localhost:5000/todos/${todo.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !todo.completed,
      }),
    });

    fetchTodos();
  };
  const updateTodo = async (todo) => {

    const newTask = prompt(
      "Enter new task:",
      todo.task
    );

    if (!newTask || !newTask.trim()) return;

    await fetch(
      `http://localhost:5000/todos/${todo.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          task: newTask,
        }),
      }
    );

    fetchTodos();
  };
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>Todo List</h1>

        <p className="subtitle">
          Enter your daily activities and stay productive.
        </p>

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

        <h3>Total Tasks: {todos.length}</h3>
        <h4>Completed: {completedCount}</h4>

        <h4>Pending: {pendingCount}</h4>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTodo}>Add</button>
        </div>

        <div className="todo-list">

  {todos.length === 0 ? (
    <p className="empty-message">
      No tasks yet. Add your first task!
    </p>
  ) : (
    todos.map((todo) => (
      <div key={todo.id} className="todo-item">

        <div className="task-section">

          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo)}
          />

          <span
            className={
              todo.completed
                ? "completed-task"
                : ""
            }
          >
            {todo.task}
          </span>

        </div>

        <div className="action-buttons">

          <button
            className="edit-btn"
            onClick={() => updateTodo(todo)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteTodo(todo.id)}
          >
            Delete
          </button>

        </div>

      </div>
    ))
  )}

</div>
      </div>
    </div>
  );
}

export default App;