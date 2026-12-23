import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: string;
};

const variantClasses: Record<ButtonVariant, { container: string; label: string }> = {
  primary: { container: "bg-action", label: "text-white" },
  outline: { container: "bg-transparent border-[1.5px] border-white", label: "text-white" },
};

export function Button({ variant = "primary", children, className = "", disabled, ...props }: ButtonProps) {
  const styles = variantClasses[variant];
  return (
    <button
      type="button"
      disabled={disabled}
      className={`w-full items-center justify-center rounded-[14px] px-5 py-4 flex active:opacity-80 ${styles.container} ${disabled ? "opacity-45" : ""} ${className}`.trim()}
      {...props}
    >
      <span className={`mx-auto text-base font-semibold ${styles.label}`}>{children}</span>
    </button>
  );
}
