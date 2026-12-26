import type { ReactNode } from "react";

export default function PractitionerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="min-h-screen bg-slate-100 text-slate-950">{children}</div>;
}
