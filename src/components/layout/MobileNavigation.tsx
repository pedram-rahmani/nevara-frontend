"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "جستجو", href: "/search" },
  { label: "خدمات", href: "/search" },
  { label: "درباره ما", href: "/about" },
  { label: "پرسش‌های متداول", href: "/faq" },
];

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="باز کردن منوی موبایل"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-10 items-center justify-center rounded-xl text-content hover:bg-surface-hover"
      >
        <span aria-hidden="true" className="text-xl">
          {isOpen ? "×" : "☰"}
        </span>
      </button>

      {isOpen && (
        <nav className="absolute inset-x-0 top-full border-b border-border bg-surface px-4 py-4 shadow-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-content hover:bg-surface-hover"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
