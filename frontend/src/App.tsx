import { Routes, Route, Navigate } from "react-router-dom";

import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { CreateActivityPage } from "./pages/CreateActivityPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

function App() {
  return (
      <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
              path="/dashboard"
              element={
                  <ProtectedRoute>
                      <DashboardPage />
                  </ProtectedRoute>
              }
          />
          <Route
              path="/activities/new"
              element={
                  <ProtectedRoute>
                      <CreateActivityPage />
                  </ProtectedRoute>
              }
          />
      </Routes>
  );
}

export default App;
