import Image from "next/image";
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
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-2">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border/70 bg-surface/90 px-4 shadow-sm backdrop-blur-xl sm:h-18 sm:px-5">
        <ButtonLink
          href="/"
          variant="ghost"
          size="sm"
          className="px-0 hover:bg-transparent"
        >
          <span className="rounded-xl bg-white px-2 py-1">
            <Image
              src="/nevara-logo.png"
              alt="NEVARA"
              width={180}
              height={47}
              priority
              className="h-9 w-auto object-contain"
            />
          </span>
        </ButtonLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <ButtonLink
              key={item.label}
              href={item.href}
              variant="ghost"
              size="sm"
              className="text-content-muted hover:bg-surface-hover hover:text-content"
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
