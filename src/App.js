import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState({ id: '', taskName: '', completed: false });

  const [allTasks, setAllTasks] = useState(() => {
    const raw = window.localStorage.getItem("allTasks");
    return raw ? JSON.parse(raw) : [];
  });

  const [filter, setFilter] = useState("All");  // "All", "Active", or "Completed"

  function handleAddInput(e) {
    setTask(prev => ({
      ...prev,
      taskName: e.target.value
    }));
  }

  function handleAdd() {
    if (!task.taskName.trim()) {
      return;  // don’t add empty tasks
    }
    const newTask = {
      id: (allTasks.at(-1)?.id ?? 0) + 1,
      taskName: task.taskName.trim(),
      completed: false
    };
    const updated = [...allTasks, newTask];
    setAllTasks(updated);
    window.localStorage.setItem("allTasks", JSON.stringify(updated));
    setTask({ id: '', taskName: '', completed: false });
  }

  function handleDelete(id) {
    const updated = allTasks.filter(t => t.id !== id);
    setAllTasks(updated);
    window.localStorage.setItem("allTasks", JSON.stringify(updated));
  }

  function handleToggle(id) {
    const updated = allTasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setAllTasks(updated);
    window.localStorage.setItem("allTasks", JSON.stringify(updated));
  }

  function filterTask(t) {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  }

  return (
    <div className="App">
      <div className="input-container">
        <input
          type="text"
          value={task.taskName}
          placeholder="Add a new task"
          onChange={handleAddInput}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="filter-container">
        <label>
          <input
            type="radio"
            name="taskFilter"
            value="All"
            checked={filter === "All"}
            onChange={() => setFilter("All")}
          />
          All
        </label>
        <label>
          <input
            type="radio"
            name="taskFilter"
            value="Active"
            checked={filter === "Active"}
            onChange={() => setFilter("Active")}
          />
          Active
        </label>
        <label>
          <input
            type="radio"
            name="taskFilter"
            value="Completed"
            checked={filter === "Completed"}
            onChange={() => setFilter("Completed")}
          />
          Completed
        </label>
      </div>

      <ul className="task-list">
        {allTasks.filter(filterTask).map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => handleToggle(t.id)}
            />
            <span className={t.completed ? "task-info completed" : "task-info"}>
              {t.taskName}
            </span>
            <button className="delete-btn" onClick={() => handleDelete(t.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
