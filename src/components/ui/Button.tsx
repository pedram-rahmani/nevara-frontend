import Link, { type LinkProps } from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "inverse"
  | "danger"
  | "success"
  | "warning"
  | "info"
  | "pending";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover focus-visible:ring-primary",
  secondary:
    "bg-surface-muted text-content hover:bg-surface-hover focus-visible:ring-primary",
  outline:
    "border border-border bg-transparent text-content hover:bg-surface-hover focus-visible:ring-primary",
  ghost:
    "bg-transparent text-content hover:bg-surface-hover focus-visible:ring-primary",
  inverse:
    "bg-on-inverse text-inverse hover:brightness-95 focus-visible:ring-on-inverse",
  danger:
    "bg-danger text-on-danger hover:brightness-90 focus-visible:ring-danger",
  success:
    "bg-success text-on-success hover:brightness-90 focus-visible:ring-success",
  warning:
    "bg-warning text-on-warning hover:brightness-90 focus-visible:ring-warning",
  info:
    "bg-info text-on-info hover:brightness-90 focus-visible:ring-info",
  pending:
    "bg-pending text-on-pending hover:brightness-90 focus-visible:ring-pending",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "size-10 p-0",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export type ButtonLinkProps = LinkProps &
  ComponentPropsWithoutRef<"a"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </Link>
  );
}
