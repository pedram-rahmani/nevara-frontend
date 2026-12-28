import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends ComponentPropsWithoutRef<"select"> {
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
  options?: readonly SelectOption[];
  containerClassName?: string;
}

export function Select({
  label,
  error,
  helperText,
  placeholder,
  options,
  children,
  containerClassName,
  className,
  id,
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-semibold text-content"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${selectId}-error`
            : helperText
              ? `${selectId}-hint`
              : undefined
        }
        className={cn(
          "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm text-content outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60",
          error && "border-danger focus:border-danger focus:ring-danger/15",
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))
          : children}
      </select>
      {error ? (
        <p id={`${selectId}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${selectId}-hint`} className="text-xs text-content-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
