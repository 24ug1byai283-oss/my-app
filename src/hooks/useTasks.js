// src/hooks/useTasks.js
import { useState, useEffect, useCallback } from "react";
import { fetchTasks, createTask, deleteTask } from "../api/api";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addTask = async (task) => {
    try {
      const created = await createTask(task);
      setTasks(prev => [...prev, created]);
      return created;
    } catch (err) {
      throw err;
    }
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    setTasks(prev => prev.filter(t => String(t.id) !== String(id)));
  };

  return { tasks, loading, error, load, addTask, removeTask };
}
