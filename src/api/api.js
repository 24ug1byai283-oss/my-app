// src/api/api.js
import axios from "axios";

const API_BASE = "http://localhost:4001"; // your json-server port

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// ================== TASK APIs ==================
export async function fetchTasks() {
  const res = await api.get("/tasks");
  return res.data;
}

export async function createTask(payload) {
  const res = await api.post("/tasks", payload);
  return res.data;
}

export async function deleteTask(id) {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
}

// ================== ROUTINE APIs ==================
export async function fetchRoutines() {
  const res = await api.get("/routines");
  return res.data;
}

export async function createRoutine(payload) {
  const res = await api.post("/routines", payload);
  return res.data;
}

export async function deleteRoutine(id) {
  const res = await api.delete(`/routines/${id}`);
  return res.data;
}

// ✅ NEW — Update routine
export async function updateRoutine(id, payload) {
  const res = await api.put(`/routines/${id}`, payload);
  return res.data;
}

export default api;
