import Link from "next/link";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "جستجو", href: "/search" },
  { label: "خدمات", href: "/search" },
  { label: "درباره ما", href: "/about" },
];

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-black tracking-tight text-content sm:text-2xl"
        >
          NEVARA
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-content-muted md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MobileNavigation />
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-content transition-colors hover:bg-surface-muted sm:inline-flex"
          >
            ورود
          </Link>
          <Link
            href="/register"
            className="inline-flex rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover sm:px-5"
          >
            ثبت‌نام
          </Link>
        </div>
      </div>
    </header>
  );
}
