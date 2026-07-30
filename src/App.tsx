import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home/Home";
import Roadmap from "./pages/Roadmap/Roadmap";
import Lesson from "./pages/Lesson/Lesson";
import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/roadmap" element={<Roadmap />} />

        <Route
          path="/lesson"
          element={<Navigate to="/roadmap" replace />}
        />

        <Route
          path="/lesson/:lessonId"
          element={<Lesson />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;