// src/pages/TasksPage.jsx
import { useState } from "react";
import useTasks from "../hooks/useTasks";

export default function TasksPage() {
  const { tasks, loading, error, addTask, removeTask } = useTasks();
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAdd = async (e) => {
    e?.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await addTask({ title });
      setTitle("");
    } catch (err) {
      alert("Failed to add task: " + (err.message || err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2>Tasks</h2>

      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <input
          placeholder="New task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" disabled={saving}>{saving ? "Adding…" : "Add Task"}</button>
      </form>

      {loading && <div>Loading tasks…</div>}
      {error && <div style={{ color: "red" }}>Error: {String(error)}</div>}

      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: 8 }}>
            {task.title}
            <button onClick={() => {
              if (!confirm("Delete this task?")) return;
              removeTask(task.id);
            }} style={{ marginLeft: 8 }}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {!loading && tasks.length === 0 && <div>No tasks yet.</div>}
    </div>
  );
}
