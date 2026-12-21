import type { ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
  loading?: boolean;
  fullWidth?: boolean;
}

const Button = ({
  children,
  variant = "primary",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) => {

  const baseStyles = `
    inline-flex items-center justify-center gap-2
    px-5 py-3 rounded-xl
    text-sm font-semibold
    transition-all duration-300
    active:scale-[0.98]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-primary
    disabled:opacity-50
    disabled:cursor-not-allowed
  `;

  const variants = {
    primary: `
      bg-linear-to-r from-primary to-primary-hover
      text-white
      shadow-sm hover:shadow-md
      hover:brightness-110
    `,

    secondary: `
      bg-primary-light text-primary
      hover:bg-primary/15
    `,

    outline: `
      border border-primary
      text-primary bg-transparent
      hover:bg-primary-light
    `,

    danger: `
      bg-critical text-white
      hover:brightness-90
    `,
  };

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading && (
        <LoaderCircle
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
};

export default Button;