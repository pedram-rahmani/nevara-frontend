import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export function Textarea({
  label,
  error,
  helperText,
  containerClassName,
  className,
  id,
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-semibold text-content"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${textareaId}-error`
            : helperText
              ? `${textareaId}-hint`
              : undefined
        }
        className={cn(
          "min-h-28 w-full resize-y rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-7 text-content outline-none transition-colors placeholder:text-content-muted focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60",
          error &&
            "border-danger focus:border-danger focus:ring-danger/15",
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${textareaId}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${textareaId}-hint`} className="text-xs text-content-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
