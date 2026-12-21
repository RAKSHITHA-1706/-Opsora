import { useId, useState } from "react";
import type { InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: LucideIcon;
  error?: string;
}

const Input = ({
  label,
  icon: Icon,
  error,
  type = "text",
  className = "",
  id,
  disabled,
  ...props
}: InputProps) => {

  const [showPassword, setShowPassword] = useState(false);

  const generatedId = useId();
  const inputId = id || generatedId;

  const isPassword = type === "password";

  return (
    <div className="w-full">

      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-heading mb-2"
        >
          {label}
        </label>
      )}

      <div className="relative">

        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className="absolute left-4 top-1/2
            -translate-y-1/2 text-muted pointer-events-none"
          />
        )}

        <input
          {...props}
          id={inputId}
          disabled={disabled}
          type={isPassword && showPassword ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`
            w-full py-3.5 rounded-xl
            bg-surface text-heading text-sm
            border outline-none
            placeholder:text-muted/70
            transition-all duration-300
            disabled:opacity-50
            disabled:cursor-not-allowed

            ${Icon ? "pl-11" : "pl-4"}

            ${isPassword ? "pr-12" : "pr-4"}

            ${
              error
                ? "border-critical focus:ring-4 focus:ring-critical/10"
                : "border-border focus:border-primary focus:ring-4 focus:ring-primary/10"
            }

            ${className}
          `}
        />

        {isPassword && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
            className="absolute right-4 top-1/2
            -translate-y-1/2 text-muted
            hover:text-primary transition-colors"
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
            )}
          </button>
        )}

      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-critical text-xs mt-1.5"
        >
          {error}
        </p>
      )}

    </div>
  );
};

export default Input;