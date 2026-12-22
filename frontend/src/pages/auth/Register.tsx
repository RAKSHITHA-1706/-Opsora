import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

interface RegisterForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type FormErrors = Partial<Record<keyof RegisterForm, string>>;

const Register = () => {
  const [formData, setFormData] = useState<RegisterForm>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters";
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
    setMessage("");

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    // Temporary frontend simulation
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    setLoading(false);

    setMessage(
      "Registration form validated. Backend connection pending."
    );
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

        <Input
          label="Password"
          type="password"
          placeholder="Minimum 8 characters"
          icon={LockKeyhole}
          autoComplete="new-password"
          value={formData.password}
          disabled={loading}
          onChange={(e) =>
            handleChange("password", e.target.value)
          }
          error={errors.password}
        />

        <Input
          label="Confirm password"
          type="password"
          placeholder="Re-enter your password"
          icon={LockKeyhole}
          autoComplete="new-password"
          value={formData.confirmPassword}
          disabled={loading}
          onChange={(e) =>
            handleChange(
              "confirmPassword",
              e.target.value
            )
          }
          error={errors.confirmPassword}
        />

        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          {loading ? "Validating..." : "Create account"}
          {!loading && <ArrowRight size={17} />}
        </Button>

        {message && (
          <p
            role="status"
            className="text-sm text-healthy"
          >
            {message}
          </p>
        )}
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