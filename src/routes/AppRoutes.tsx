import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Roadmap from "../pages/Roadmap/Roadmap";
import Dashboard from "../pages/Dashboard/Dashboard";
import Lesson from "../pages/Lesson/Lesson";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/lesson/:lessonId" element={<Lesson />} />
    </Routes>
  );
}