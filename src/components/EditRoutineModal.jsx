// src/components/EditRoutineModal.jsx
import React, { useState, useEffect } from "react";

export default function EditRoutineModal({ open, onClose, routine, onSave, saving }) {
  const [name, setName] = useState(routine?.name || "");

  useEffect(() => {
    setName(routine?.name || "");
  }, [routine]);

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, display: "grid", placeItems: "center",
      background: "rgba(0,0,0,0.5)", zIndex: 50
    }}>
      <div style={{ background: "#222", padding: 20, borderRadius: 8, width: 360 }}>
        <h3 style={{ marginTop: 0 }}>Edit Routine</h3>

        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Routine name"
          style={{ width: "100%", padding: "8px 10px", marginBottom: 12 }}
        />

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "8px 12px" }}>Cancel</button>
          <button
            onClick={() => onSave({ ...routine, name })}
            disabled={saving || !name.trim()}
            style={{ padding: "8px 12px" }}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
