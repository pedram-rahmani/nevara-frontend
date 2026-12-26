import type { ReactNode } from "react";

export default function PractitionerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface-muted text-content">{children}</div>
  );
}
