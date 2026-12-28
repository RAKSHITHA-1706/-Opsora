import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";

import {
  Mail,
  LockKeyhole,
  ArrowRight,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import { loginUser } from "../../services/authService";
import { setSession } from "../../services/authSession";

import type { ApiError } from "../../types/auth";

interface LoginErrors {
  email?: string;
  password?: string;
}

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [successMessage, setSuccessMessage] = useState(
    typeof location.state?.message === "string"
      ? location.state.message
      : ""
  );

  const [errors, setErrors] = useState<LoginErrors>({});

  // Validate login form
  const validateForm = (): boolean => {
    const newErrors: LoginErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Authenticate through backend
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading) return;

    setMessage("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });

      if (
        !response.success ||
        !response.data?.accessToken ||
        !response.data.user ||
        !response.data.workspace ||
        !response.data.role ||
        !Number.isFinite(response.data.expiresIn) ||
        response.data.expiresIn <= 0
      ) {
        setMessage(
          "Unable to sign in. Please try again."
        );

        return;
      }

      const {
        accessToken,
        expiresIn,
        user,
        workspace,
        role,
      } = response.data;

      // Store authenticated session
      setSession(
        accessToken,
        {
          user,
          workspace,
          role,
        },
        expiresIn
      );

      // Redirect to dashboard
      navigate("/dashboard", {
        replace: true,
      });
    } catch (error: unknown) {
      if (axios.isAxiosError<ApiError>(error)) {
        const status = error.response?.status;

        // Backend unavailable
        if (!error.response) {
          setMessage(
            "Unable to connect to the server. Please try again."
          );

          return;
        }

        // Invalid credentials
        if (status === 401) {
          setMessage(
            "Invalid email address or password."
          );

          return;
        }

        // Restricted account
        if (status === 403) {
          setMessage(
            "You do not have access to this workspace."
          );

          return;
        }

        // Invalid request
        if (status === 400) {
          setMessage(
            "Please check your email address and password."
          );

          return;
        }

        // Too many attempts
        if (status === 429) {
          setMessage(
            "Too many login attempts. Please try again later."
          );

          return;
        }

        // Server error
        if (status && status >= 500) {
          setMessage(
            "Something went wrong on our server. Please try again."
          );

          return;
        }

        setMessage(
          "Unable to sign in. Please try again."
        );
      } else {
        setMessage(
          "An unexpected error occurred. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-heading">
        Welcome back
      </h1>

      <p className="text-muted mt-2 mb-8 text-sm">
        Sign in to your Opsora workspace.
      </p>

      {/* Registration success notification */}
      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-2
          bg-healthy/5 border border-healthy/20
          rounded-lg px-4 py-3 mb-5
          text-healthy text-sm"
        >
          <CircleCheck
            size={17}
            className="shrink-0 mt-0.5"
          />

          <span>{successMessage}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Email address */}
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          icon={Mail}
          value={email}
          autoComplete="email"
          disabled={loading}
          onChange={(e) => {
            setEmail(e.target.value);

            setErrors((prev) => ({
              ...prev,
              email: "",
            }));

            setMessage("");
          }}
          error={errors.email}
        />

        {/* Password */}
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={LockKeyhole}
          value={password}
          autoComplete="current-password"
          disabled={loading}
          onChange={(e) => {
            setPassword(e.target.value);

            setErrors((prev) => ({
              ...prev,
              password: "",
            }));

            setMessage("");
          }}
          error={errors.password}
        />

        {/* Forgot password */}
        <div className="flex items-center justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-semibold
            text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Authentication error */}
        {message && (
          <div
            role="alert"
            className="flex items-start gap-2
            bg-critical/5 border border-critical/20
            rounded-lg px-4 py-3
            text-critical text-sm"
          >
            <CircleAlert
              size={17}
              className="shrink-0 mt-0.5"
            />

            <span>{message}</span>
          </div>
        )}

        {/* Sign in button */}
        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          {loading ? "Signing in..." : "Sign in"}

          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      {/* Registration link */}
      <p className="text-center text-sm text-muted mt-8">
        Don't have an account?{" "}

        <Link
          to="/register"
          className="text-primary font-semibold hover:underline"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;