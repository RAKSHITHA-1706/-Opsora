import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, LockKeyhole, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: {
      email?: string;
      password?: string;
    } = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    setMessage("");

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    // Temporary simulation until backend integration
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setMessage("Form validation successful. Backend connection pending.");
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-heading">
        Welcome back
      </h1>

      <p className="text-muted mt-2 mb-8 text-sm">
        Sign in to your Opsora workspace.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          icon={Mail}
          value={email}
          autoComplete="email"
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((prev) => ({ ...prev, email: "" }));
            setMessage("");
          }}
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={LockKeyhole}
          value={password}
          autoComplete="current-password"
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: "" }));
            setMessage("");
          }}
          error={errors.password}
        />

        <div className="flex items-center justify-between">

          <label
            className="flex items-center gap-2
            text-sm text-muted cursor-pointer"
          >
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 accent-primary"
            />
            Remember me
          </label>

          <Link
  to="/forgot-password"
  className="text-sm font-semibold
  text-primary hover:underline"
>
  Forgot password?
</Link>

        </div>

        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          {loading ? "Signing in..." : "Sign in"}
          {!loading && <ArrowRight size={17} />}
        </Button>

        {message && (
          <p role="status" className="text-sm text-healthy">
            {message}
          </p>
        )}

      </form>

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