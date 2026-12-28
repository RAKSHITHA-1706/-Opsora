import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
  CircleAlert,
} from "lucide-react";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import { registerUser } from "../../services/authService";
import type { ApiError } from "../../types/auth";

interface RegisterForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type FormErrors = Partial<Record<keyof RegisterForm, string>>;

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterForm>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (
    field: keyof RegisterForm,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
      ...(field === "password"
        ? { confirmPassword: "" }
        : {}),
    }));

    setMessage("");
  };

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();

    if (!fullName) {
      newErrors.fullName = "Full name is required";
    } else if (fullName.length < 2) {
      newErrors.fullName =
        "Full name must contain at least 2 characters";
    } else if (fullName.length > 100) {
      newErrors.fullName =
        "Full name cannot exceed 100 characters";
    }

    if (!email) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Enter a valid email address";
    } else if (email.length > 254) {
      newErrors.email = "Email address is too long";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 15) {
      newErrors.password =
        "Password must contain at least 15 characters";
    } else if (formData.password.length > 128) {
      newErrors.password =
        "Password cannot exceed 128 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Register user through backend API
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading) return;

    setMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await registerUser({
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (response.success) {
        navigate("/login", {
          replace: true,
          state: {
            message:
              "Account created successfully. Please sign in.",
          },
        });

        return;
      }

      setMessage(
        response.message || "Unable to create your account."
      );
    } catch (error: unknown) {
      if (axios.isAxiosError<ApiError>(error)) {
        const status = error.response?.status;
        const errorData = error.response?.data;

        // Backend unavailable
        if (!error.response) {
          setMessage(
            "Unable to reach the server. Please try again."
          );

          return;
        }

        // Duplicate email
        if (status === 409) {
          setErrors({
            email:
              "An account with this email already exists.",
          });

          return;
        }

        // Backend validation errors
        if (status === 400 && errorData?.errors?.length) {
          const fieldErrors: FormErrors = {};

          errorData.errors.forEach((item) => {
            if (
              item.field === "fullName" ||
              item.field === "email" ||
              item.field === "password"
            ) {
              fieldErrors[item.field] = item.message;
            }
          });

          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
            return;
          }
        }

        // Server errors
        if (status && status >= 500) {
          setMessage(
            "Something went wrong on our server. Please try again."
          );

          return;
        }

        setMessage(
          errorData?.message ||
            "Unable to create your account. Please try again."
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
        Create your account
      </h1>

      <p className="text-muted mt-2 mb-6 text-sm">
        Get started with your Opsora workspace.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        {/* Full name */}
        <Input
          label="Full name"
          placeholder="Enter your full name"
          icon={User}
          autoComplete="name"
          value={formData.fullName}
          disabled={loading}
          onChange={(e) =>
            handleChange("fullName", e.target.value)
          }
          error={errors.fullName}
        />

        {/* Email */}
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          icon={Mail}
          autoComplete="email"
          value={formData.email}
          disabled={loading}
          onChange={(e) =>
            handleChange("email", e.target.value)
          }
          error={errors.email}
        />

        {/* Password */}
        <Input
          label="Password"
          type="password"
          placeholder="Minimum 15 characters"
          icon={LockKeyhole}
          autoComplete="new-password"
          value={formData.password}
          disabled={loading}
          onChange={(e) =>
            handleChange("password", e.target.value)
          }
          error={errors.password}
        />

        {/* Confirm password */}
        <Input
          label="Confirm password"
          type="password"
          placeholder="Re-enter your password"
          icon={LockKeyhole}
          autoComplete="new-password"
          value={formData.confirmPassword}
          disabled={loading}
          onChange={(e) =>
            handleChange("confirmPassword", e.target.value)
          }
          error={errors.confirmPassword}
        />

        {/* Server error */}
        {message && (
          <div
            role="alert"
            className="flex items-start gap-2
            bg-critical/5 border border-critical/20
            rounded-lg px-4 py-3 text-critical text-sm"
          >
            <CircleAlert
              size={17}
              className="shrink-0 mt-0.5"
            />

            <span>{message}</span>
          </div>
        )}

        {/* Submit button */}
        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          {loading ? "Creating account..." : "Create account"}

          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      <p className="text-center text-sm text-muted mt-6">
        Already have an account?{" "}

        <Link
          to="/login"
          className="text-primary font-semibold hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;