import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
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
        <ButtonLink
          href="/"
          variant="ghost"
          size="sm"
          className="px-0 text-xl font-black tracking-tight text-content hover:bg-transparent sm:text-2xl"
        >
          NEVARA
        </ButtonLink>

        <nav className="hidden items-center gap-8 text-sm font-medium text-content-muted md:flex">
          {navigation.map((item) => (
            <ButtonLink
              key={item.label}
              href={item.href}
              variant="ghost"
              size="sm"
              className="px-2 text-content-muted hover:bg-transparent hover:text-primary"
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
            className="hidden sm:inline-flex"
          >
            ورود
          </ButtonLink>
          <ButtonLink
            href="/register"
            variant="primary"
          >
            ثبت‌نام
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
