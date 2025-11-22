// src/pages/RoutinePage.jsx
import React, { useState, useRef } from "react";
import useRoutines from "../hooks/useRoutines";
import EditRoutineModal from "../components/EditRoutineModal";

export default function RoutinePage() {
  const { routines, loading, error, addRoutine, removeRoutine, updateRoutine } = useRoutines();
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  // Modal state
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleAdd = async (e) => {
    e?.preventDefault();
    if (!name.trim()) return;
    try {
      await addRoutine({ name: name.trim() });
      setName("");
      inputRef.current?.focus();
    } catch (err) {
      console.error(err);
      // show toast or inline error
    }
  };

  const handleOpenEdit = (r) => setEditing(r);

  const handleSaveEdit = async (updated) => {
    setSaving(true);
    try {
      await updateRoutine(updated.id, { name: updated.name });
      setEditing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading routines…</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1>Routines</h1>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          ref={inputRef}
          placeholder="New routine..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px 10px", flex: "0 0 300px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>Add Routine</button>
      </form>

      <ul>
        {routines.map(r => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            <span style={{ marginRight: 12 }}>{r.name}</span>
            <button onClick={() => handleOpenEdit(r)} style={{ marginRight: 8 }}>Edit</button>
            <button onClick={() => removeRoutine(r.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <EditRoutineModal
        open={!!editing}
        onClose={() => setEditing(null)}
        routine={editing}
        onSave={handleSaveEdit}
        saving={saving}
      />
    </div>
  );
}
