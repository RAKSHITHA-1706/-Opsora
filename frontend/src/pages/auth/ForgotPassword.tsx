import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  KeyRound,
  CircleCheck,
} from "lucide-react";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Email address is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address");
      return;
    }

    setLoading(true);

    // Temporary frontend simulation
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <AuthLayout>

      <div
        className="w-14 h-14 rounded-2xl
        bg-primary-light flex items-center
        justify-center mb-6"
      >
        {submitted ? (
          <CircleCheck
            size={27}
            className="text-healthy"
          />
        ) : (
          <KeyRound
            size={27}
            className="text-primary"
          />
        )}
      </div>

      {!submitted ? (
        <>
          <h1
            className="text-3xl font-bold
            text-heading tracking-tight"
          >
            Forgot password?
          </h1>

          <p
            className="text-muted mt-3 mb-8
            text-sm leading-relaxed"
          >
            Enter the email address associated with
            your Opsora account to reset your password.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6"
          >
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
                setError("");
              }}
              error={error}
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
            >
              {loading ? "Processing..." : "Send reset link"}

              {!loading && <ArrowRight size={17} />}
            </Button>
          </form>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-heading">
            Email validated
          </h1>

          <p
            className="text-muted mt-3
            text-sm leading-relaxed"
          >
            Your email address passed validation.
          </p>

          <div
            className="mt-5 p-4 rounded-xl
            bg-primary-light text-primary text-sm"
          >
            Email delivery will be available after
            backend integration.
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                setSubmitted(false);
                setEmail("");
              }}
            >
              Try another email
            </Button>
          </div>
        </>
      )}

      <div className="flex justify-center mt-8">
        <Link
  to="/login"
  className="flex items-center gap-2
  text-sm font-semibold text-primary
  hover:underline transition-all"
>
  <ArrowLeft size={17} />
  Back to sign in
</Link>
      </div>

    </AuthLayout>
  );
};

export default ForgotPassword;