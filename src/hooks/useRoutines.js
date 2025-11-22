// src/hooks/useRoutines.js
import { useEffect, useState } from "react";
import { fetchRoutines, createRoutine, deleteRoutine, updateRoutine } from "../api/api";

export default function useRoutines() {
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchRoutines()
      .then((data) => {
        if (mounted) setRoutines(data);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load routines");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => (mounted = false);
  }, []);

  async function addRoutine(payload) {
    try {
      setLoading(true);
      const created = await createRoutine(payload);
      setRoutines((prev) => [...prev, created]);
      return created;
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to add routine");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  // Optimistic delete with rollback on error
  async function removeRoutine(id) {
    const previous = routines;
    // optimistic update
    setRoutines((prev) => prev.filter((r) => String(r.id) !== String(id)));

    try {
      await deleteRoutine(id);
      // success — nothing else to do
    } catch (err) {
      console.error(err);
      // rollback to previous state
      setRoutines(previous);
      setError(err.message || "Failed to delete routine");
      // rethrow so UI can handle if needed
      throw err;
    }
  }

  // Save/update with optimistic UI and fallback
  async function saveRoutine(id, payload) {
    try {
      // optimistic update: apply immediately
      setRoutines((prev) => prev.map((r) => (String(r.id) === String(id) ? { ...r, ...payload } : r)));
      const updated = await updateRoutine(id, payload);
      // ensure server response applied
      setRoutines((prev) => prev.map((r) => (String(r.id) === String(id) ? updated : r)));
      return updated;
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update routine");
      // fallback: re-fetch fresh data
      try {
        const fresh = await fetchRoutines();
        setRoutines(fresh);
      } catch (fetchErr) {
        console.error("Failed to refetch routines after update error:", fetchErr);
      }
      throw err;
    }
  }

  return {
    routines,
    loading,
    error,
    addRoutine,
    removeRoutine,
    updateRoutine: saveRoutine,
  };
}
