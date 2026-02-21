import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login.jsx";
import Registration from "./features/auth/Registration.jsx";
import Projects from "./features/projects/Projects.jsx";
import DashboardLayout from "./layout/DashboardLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Projects />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;