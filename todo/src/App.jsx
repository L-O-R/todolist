import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Initialize state from localStorage directly
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("sleek_tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(
      "sleek_tasks",
      JSON.stringify(tasks),
    );
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
      },
    ]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task,
      ),
    );
  };

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="app">
      <div className="title-row">
        <h1>sleek.do</h1>
        <span className="task-stats">
          {pendingTasks.length} pending •{" "}
          {completedTasks.length} done
        </span>
      </div>

      <div className="add-task">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Write a task…"
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>+ Add</button>
      </div>

      {/* Pending tasks */}
      <div className="task-section">
        <div className="section-header">
          <h2>To do</h2>
          {pendingTasks.length > 0 && (
            <span className="badge">
              {pendingTasks.length}
            </span>
          )}
        </div>
        {pendingTasks.length === 0 ? (
          <div className="empty-state">
            ✨ All clear — add a task above
          </div>
        ) : (
          <ul className="task-list">
            {pendingTasks.map((task) => (
              <li key={task.id} className="task-item">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  className="task-check"
                />
                <span className="task-text">
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                  aria-label="Delete task">
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Completed tasks */}
      {completedTasks.length > 0 && (
        <div className="task-section">
          <div className="section-header">
            <h2>Completed</h2>
            <span className="badge">
              {completedTasks.length}
            </span>
          </div>
          <ul className="task-list">
            {completedTasks.map((task) => (
              <li
                key={task.id}
                className="task-item completed">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  className="task-check"
                />
                <span className="task-text">
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                  aria-label="Delete task">
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
