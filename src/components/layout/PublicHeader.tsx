import Link from "next/link";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

const navigation = [
  { label: "جستجو", href: "/search" },
  { label: "خدمات", href: "/search" },
  { label: "درباره ما", href: "/about" },
];

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl"
        >
          NEVARA
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-cyan-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MobileNavigation />
          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex"
          >
            ورود
          </Link>
          <Link
            href="/register"
            className="inline-flex rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 sm:px-5"
          >
            ثبت‌نام
          </Link>
        </div>
      </div>
    </header>
  );
}
