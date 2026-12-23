import type { InputHTMLAttributes } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function TextField({ label, className = "", ...props }: TextFieldProps) {
  return (
    <div className="mt-5">
      <label className="text-[13px] font-semibold text-secondary">{label}</label>
      <input
        className={`mt-2 block w-full rounded-2xl border border-border-light bg-white px-4 py-3.5 text-[17px] text-secondary placeholder:text-placeholder ${className}`.trim()}
        {...props}
      />
    </div>
  );
}
