import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "خدمات سلامت", href: "/search" },
  { label: "مراکز درمانی", href: "/search?type=provider" },
  { label: "درباره NEVARA", href: "/about" },
];

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border/70 bg-surface/90 px-4 shadow-sm backdrop-blur-xl sm:h-18 sm:px-5">
        <ButtonLink
          href="/"
          variant="ghost"
          size="sm"
          className="gap-2 px-0 hover:bg-transparent"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-on-primary">
            N
          </span>
          <span className="text-lg font-black tracking-tight text-content sm:text-xl">
            NEVARA
          </span>
        </ButtonLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <ButtonLink
              key={item.label}
              href={item.href}
              variant="ghost"
              size="sm"
              className="text-content-muted hover:bg-surface-muted hover:text-content"
            >
              {item.label}
            </ButtonLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MobileNavigation />
          <ThemeToggle />
          <ButtonLink
            href="/login"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            ورود
          </ButtonLink>
          <ButtonLink
            href="/register"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            ثبت‌نام
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
