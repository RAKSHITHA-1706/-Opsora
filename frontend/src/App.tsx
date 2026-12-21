import AuthVisual from "./components/common/AuthVisual";
import Logo from "./components/common/Logo";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";

import {
  Mail,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";

function App() {
  return (
    <div className="min-h-screen flex bg-background">

      {/* Left visual section */}
      <div className="hidden lg:block lg:w-[55%]">
        <AuthVisual />
      </div>

      {/* Right authentication section */}
      <div
        className="w-full lg:w-[45%]
        flex items-center justify-center
        px-8 py-12"
      >
        <div className="w-full max-w-sm">

          <Logo className="w-40 mb-12" />

          <h1
            className="text-3xl font-bold
            text-heading tracking-tight"
          >
            Welcome back
          </h1>

          <p className="text-muted mt-2 mb-8 text-sm">
            Sign in to your Opsora workspace.
          </p>

          <div className="space-y-5">

            <Input
              label="Email address"
              type="email"
              placeholder="you@company.com"
              icon={Mail}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={LockKeyhole}
            />

            <div className="flex items-center justify-between">

              <label
                className="flex items-center gap-2
                text-sm text-muted"
              >
                <input
                  type="checkbox"
                  className="accent-primary w-4 h-4"
                />
                Remember me
              </label>

              <button
                type="button"
                className="text-sm font-semibold
                text-primary hover:underline"
              >
                Forgot password?
              </button>

            </div>

            <Button fullWidth>
              Sign in
              <ArrowRight size={17} />
            </Button>

          </div>

          <p className="text-center text-sm text-muted mt-8">
            Don't have an account?{" "}
            <button
              type="button"
              className="text-primary font-semibold
              hover:underline"
            >
              Create account
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default App;