"use client";

import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils/cn";

interface FormFieldProps {
  id?: string;
  label?: string;
  error?: string;
  helperText?: string;
  hint?: string;
  required?: boolean;
  containerClassName?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  error,
  helperText,
  hint,
  required,
  containerClassName,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const messageId = error ? `${fieldId}-error` : `${fieldId}-hint`;

  const [hintOpen, setHintOpen] = useState(false);

  return (
    <div
      className={cn("relative flex flex-col gap-2", containerClassName)}
      onFocusCapture={() => hint && setHintOpen(true)}
      onBlurCapture={() => hint && setHintOpen(false)}
    >
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold text-content"
        >
          {label}
          {required && <span className="mr-1 text-danger">*</span>}
        </label>
      )}
      {children}
      {hint && (
        <div
          id={`${fieldId}-hint-popover`}
          role="tooltip"
          aria-hidden={!hintOpen}
          className={cn(
            "pointer-events-none absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-border bg-inverse px-3 py-2 text-xs leading-6 text-on-inverse shadow-xl transition-all duration-200",
            hintOpen
              ? "translate-y-0 opacity-100"
              : "invisible -translate-y-1 opacity-0",
          )}
        >
          {hint}
        </div>
      )}
      {error ? (
        <p id={messageId} className="text-xs text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-xs text-content-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

interface SharedFieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  hint?: string;
  containerClassName?: string;
}

const controlClasses =
  "w-full rounded-xl border border-border bg-surface text-sm text-content outline-none transition-colors placeholder:text-content-muted focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60";

interface InputProps
  extends ComponentPropsWithoutRef<"input">,
    SharedFieldProps {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      hint,
      containerClassName,
      className,
      id,
      name,
      required,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? name ?? generatedId;
    const messageId = error ? `${inputId}-error` : `${inputId}-hint`;
    const describedBy = [
      ariaDescribedBy,
      error || helperText ? messageId : "",
      hint ? `${inputId}-hint-popover` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FormField
        id={inputId}
        label={label}
        error={error}
        helperText={helperText}
        hint={hint}
        required={required}
        containerClassName={containerClassName}
      >
        <input
          {...props}
          ref={ref}
          id={inputId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={cn(
            controlClasses,
            "h-11 px-4",
            error && "border-danger focus:border-danger focus:ring-danger/15",
            className,
          )}
        />
      </FormField>
    );
  },
);

Input.displayName = "Input";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps
  extends ComponentPropsWithoutRef<"select">,
    SharedFieldProps {
  placeholder?: string;
  options?: readonly SelectOption[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helperText,
      hint,
      containerClassName,
      placeholder,
      options,
      children,
      className,
      id,
      name,
      required,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const selectId = id ?? name ?? generatedId;
    const messageId = error ? `${selectId}-error` : `${selectId}-hint`;
    const describedBy = [
      ariaDescribedBy,
      error || helperText ? messageId : "",
      hint ? `${selectId}-hint-popover` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FormField
        id={selectId}
        label={label}
        error={error}
        helperText={helperText}
        hint={hint}
        required={required}
        containerClassName={containerClassName}
      >
        <select
          {...props}
          ref={ref}
          id={selectId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={cn(
            controlClasses,
            "h-11 px-4",
            error && "border-danger focus:border-danger focus:ring-danger/15",
            className,
          )}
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
      </FormField>
    );
  },
);

Select.displayName = "Select";

interface TextareaProps
  extends ComponentPropsWithoutRef<"textarea">,
    SharedFieldProps {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      hint,
      containerClassName,
      className,
      id,
      name,
      required,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id ?? name ?? generatedId;
    const messageId = error ? `${textareaId}-error` : `${textareaId}-hint`;
    const describedBy = [
      ariaDescribedBy,
      error || helperText ? messageId : "",
      hint ? `${textareaId}-hint-popover` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FormField
        id={textareaId}
        label={label}
        error={error}
        helperText={helperText}
        hint={hint}
        required={required}
        containerClassName={containerClassName}
      >
        <textarea
          {...props}
          ref={ref}
          id={textareaId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={cn(
            controlClasses,
            "min-h-28 resize-y px-4 py-3 leading-7",
            error &&
              "border-danger focus:border-danger focus:ring-danger/15",
            className,
          )}
        />
      </FormField>
    );
  },
);

Textarea.displayName = "Textarea";
