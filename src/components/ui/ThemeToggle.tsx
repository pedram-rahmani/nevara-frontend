"use client";

import { useColorScheme } from "@/hooks/useColorScheme";

export function ThemeToggle() {
  const { isDark, toggleScheme } = useColorScheme();

  return (
    <button
      type="button"
      onClick={toggleScheme}
      aria-label={isDark ? "فعال‌کردن حالت روشن" : "فعال‌کردن حالت تاریک"}
      aria-pressed={isDark}
      title={isDark ? "حالت روشن" : "حالت تاریک"}
      className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-content transition-colors hover:bg-surface-muted"
    >
      {isDark ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="size-5"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="size-5"
        >
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        </svg>
      )}
    </button>
  );
}
