import Link, { type LinkProps } from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";

type ButtonLinkProps = LinkProps &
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
