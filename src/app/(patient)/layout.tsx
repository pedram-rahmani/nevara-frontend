import type { ReactNode } from "react";

export default function PatientLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-background text-content">{children}</div>;
}
