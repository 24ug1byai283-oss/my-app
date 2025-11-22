import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import HomePage from "./pages/HomePage";
import TasksPage from "./pages/TasksPage";
import RoutinePage from "./pages/RoutinePage";

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/routines" element={<RoutinePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
