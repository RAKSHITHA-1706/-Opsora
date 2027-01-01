import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import ProtectedRoute from "./routes/ProtectedRoute";

// Public pages
const Login = lazy(
  () => import("./pages/auth/Login")
);

const Register = lazy(
  () => import("./pages/auth/Register")
);

const ForgotPassword = lazy(
  () => import("./pages/auth/ForgotPassword")
);

// Dashboard layout
const DashboardLayout = lazy(
  () => import("./components/layout/DashboardLayout")
);

// Protected pages
const Dashboard = lazy(
  () => import("./pages/dashboard/Dashboard")
);

const Incidents = lazy(
  () => import("./pages/incidents/Incidents")
);

const LogExplorer = lazy(
  () => import("./pages/logs/LogExplorer")
);

const Analytics = lazy(
  () => import("./pages/analytics/Analytics")
);

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div
            className="min-h-screen flex
            items-center justify-center
            bg-background"
          >
            <LoaderCircle
              size={36}
              className="animate-spin text-primary"
            />
          </div>
        }
      >
        <Routes>

          {/* Default route */}
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          {/* Public routes */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>

            <Route element={<DashboardLayout />}>

              {/* Monitoring */}
              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/incidents"
                element={<Incidents />}
              />

              <Route
                path="/logs"
                element={<LogExplorer />}
              />

              {/* Intelligence */}
              <Route
                path="/analytics"
                element={<Analytics />}
              />

              <Route
                path="/insights"
                element={<h1>AI Insights</h1>}
              />

              {/* Workspace */}
              <Route
                path="/projects"
                element={<h1>Projects</h1>}
              />

              <Route
                path="/team"
                element={<h1>Team</h1>}
              />

              <Route
                path="/reports"
                element={<h1>Reports</h1>}
              />

              <Route
                path="/settings"
                element={<h1>Settings</h1>}
              />

            </Route>

          </Route>

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;