import { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle task completion status
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
      <div className="hero">
        <h1>📂 Task Tracker</h1>

        {/* Stats Section */}
        {tasks.length > 0 && (
          <div className="stats">
            <span>Total: {tasks.length}</span>
            <span>Completed: {completedCount}</span>
            <span>Pending: {tasks.length - completedCount}</span>
          </div>
        )}

        <div className="outer">
          {/* Add Task Section */}
          <div className="add-task">
            <input
              type="text"
              className="input-box"
              placeholder="Plan it, do it - start here."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="add-btn" onClick={addTask}>
              Add Task
            </button>
          </div>

          {/* Task List Section */}
          <div className="task-list">
            {tasks.length === 0 ? (
              <p className="no-tasks">
                Start fresh - add your first task and make today lighter.
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? "completed" : ""}`}
                >
                  <div className="task-content">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                    />
                    <span className="task-text">{task.text}</span>
                  </div>
                  <div className="task-meta">
                    <span
                      className={`status ${
                        task.completed ? "done" : "pending"
                      }`}
                    >
                      {task.completed ? "✓ Completed" : "⏳ Pending"}
                    </span>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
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
    </>
  );
}

export default App;
