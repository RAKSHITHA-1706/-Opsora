import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

const Login = lazy(
  () => import("./pages/auth/Login")
);

const Register = lazy(
  () => import("./pages/auth/Register")
);

const ForgotPassword = lazy(
  () => import("./pages/auth/ForgotPassword")
);

const DashboardLayout = lazy(
  () => import("./components/layout/DashboardLayout")
);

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

          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route element={<DashboardLayout />}>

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

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            <Route
              path="/insights"
              element={<h1>AI Insights</h1>}
            />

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