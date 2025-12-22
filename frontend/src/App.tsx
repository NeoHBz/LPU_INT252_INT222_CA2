import { Routes, Route, Navigate } from "react-router-dom";

import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { CreateActivityPage } from "./pages/CreateActivityPage";
import { HomePage } from "./pages/HomePage";
import { TimetablePage } from "./pages/TimetablePage";
import { SettingsPage } from "./pages/SettingsPage";
import { AppLayout } from "./components/layout/AppLayout";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

function App() {
  return (
      <Routes>
                    <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
                    <Route path="/dashboard" element={<Navigate to="/app/timetable" replace />} />
                    <Route
                        path="/activities/new"
                        element={
                            <ProtectedRoute>
                                <CreateActivityPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/app"
                        element={
                            <ProtectedRoute>
                                <AppLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="/app/home" replace />} />
                        <Route path="home" element={<HomePage />} />
                        <Route path="timetable" element={<TimetablePage />} />
                        <Route path="settings" element={<SettingsPage />} />
                    </Route>
      </Routes>
  );
}

export default App;
